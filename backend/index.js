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

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
const PORT = process.env.PORT || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const client = tavily({
  apiKey: process.env.TAVILY_API,
});

app.use("/api/auth", authRoutes);
app.post("/perplexity_search", verifyjwt, async (req, res) => {
  try {
    const query = req.body.query;
    if (!query) {
      return res.status(400).json({
        error: "Query is required",
      });
    }
    const chat = await prisma.chat.create({
      data: {
        userId: req.user.id,
      },
    });

    await prisma.message.create({
      data: {
        chatId: chat.id,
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
        chatId: chat.id,
        content: parsedResponse.answer,
        role: "assistant",
      },
    });
    res.status(200).json(parsedResponse);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: error.message,
    });
  }
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
