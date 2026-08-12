import supabase from "../lib/supabase.js";
import prisma from "../lib/prisma.js";
const verifyjwt = async (req, res, next) => {
  try {
    //console.log("hit");
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "No token provided",
      });
    }

    const token = authHeader.split(" ")[1];

    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data.user) {
      return res.status(401).json({
        message: "Invalid token",
      });
    }

    const supabaseUser = data.user;

    const user = await prisma.user.upsert({
      where: {
        supabaseId: supabaseUser.id,
      },

      update: {
        email: supabaseUser.email,
        name: supabaseUser.user_metadata?.full_name ?? null,
      },

      create: {
        supabaseId: supabaseUser.id,
        email: supabaseUser.email,
        name: supabaseUser.user_metadata?.full_name ?? null,
      },
    });

    req.user = user;

    next();
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Authentication failed",
    });
  }
};
export default verifyjwt;
