import { tavily } from "@tavily/core";
import authRoutes from "./src/routes/auth.route.js";
import { GoogleGenAI } from "@google/genai";
import express from "express";
import { z } from "zod";
import prisma from "./src/lib/prisma.js";
import verifyjwt from "./src/middlewares/auth.middleware.js";
import { System_Prompt, Prompt_template } from "./prompt.js";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(
  cors({
    origin: process.env.FRONTEND_BASE_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const PORT = process.env.PORT || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const client = tavily({
  apiKey: process.env.TAVILY_API,
});

app.use("/api/auth", authRoutes);
const processQuery = async (req, res, chatId) => {
  try {
    const query = req.body.query;

    if (!query) {
      return res.status(400).json({
        error: "Query is required",
      });
    }

    // Set title only for a new/untitled chat
    await prisma.chat.updateMany({
      where: {
        id: chatId,
        userId: req.user.id,
        title: null,
      },
      data: {
        title: query.slice(0, 100),
      },
    });

    await prisma.message.create({
      data: {
        chatId,
        content: query,
        role: "user",
      },
    });

    const searchResponse = await client.search(query, {
      searchDepth: "advanced",
    });

    const results = searchResponse.results;

    const ResponseSchema = z.object({
      answer: z.string(),
      sources: z.array(
        z.object({
          title: z.string(),
          url: z.string(),
        }),
      ),
      followUpQuestions: z.array(z.string()),
    });

    const prompt = Prompt_template.replace(
      "{{WEB_SEARCH_RESULTS}}",
      JSON.stringify(results),
    ).replace("{{USER_QUERY}}", query);

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: prompt,
      config: {
        systemInstruction: System_Prompt,
        responseMimeType: "application/json",
      },
    });

    const data = JSON.parse(response.text);

    const parsedResponse = ResponseSchema.parse(data);

    await prisma.message.create({
      data: {
        chatId,
        content: parsedResponse.answer,
        role: "assistant",
      },
    });

    return res.status(200).json({
      chatId,
      ...parsedResponse,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: error.message,
    });
  }
};
app.post("/perplexity_search", verifyjwt, async (req, res) => {
  try {
    const chat = await prisma.chat.create({
      data: {
        userId: req.user.id,
      },
    });

    return processQuery(req, res, chat.id);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: error.message,
    });
  }
});
app.post("/perplexity_search/:id", verifyjwt, async (req, res) => {
  try {
    const chatId = req.params.id;

    const chat = await prisma.chat.findFirst({
      where: {
        id: chatId,
        userId: req.user.id,
      },
    });

    if (!chat) {
      return res.status(404).json({
        error: "Chat not found",
      });
    }

    return processQuery(req, res, chatId);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: error.message,
    });
  }
});

app.get("/api/history", verifyjwt, async (req, res) => {
  try {
    const userId = req.user.id;

    const allChats = await prisma.chat.findMany({
      where: {
        userId,
      },
      orderBy: {
        updatedAt: "desc",
      },
      select: {
        id: true,
        title: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return res.status(200).json({
      history: allChats,
    });
  } catch (error) {
    console.error("History error:", error);

    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
});

app.get("/api/history/:id", verifyjwt, async (req, res) => {
  try {
    const chatId = req.params.id;

    const chat = await prisma.chat.findFirst({
      where: {
        id: chatId,
        userId: req.user.id,
      },
    });

    if (!chat) {
      return res.status(404).json({
        message: "Chat not found",
      });
    }

    const messages = await prisma.message.findMany({
      where: {
        chatId,
      },
      orderBy: {
        createdAt: "asc",
      },
      select: {
        role: true,
        content: true,
      },
    });

    return res.status(200).json({
      chatId,
      title: chat.title,
      messages,
    });
  } catch (error) {
    console.error("History error:", error);

    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
