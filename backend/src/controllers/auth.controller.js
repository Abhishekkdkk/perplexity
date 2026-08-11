import prisma from "../lib/prisma.js";
import supabase from "../lib/supabase.js";

const signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      return res.status(400).json({ error: error.message });
    }
    return res.status(200).json({
      message: "Sign in successful",
      user: data.user,
      session: data.session,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};
const signup = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { name } = req.body || null;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
    if (error) {
      return res.status(400).json({ error: error.message });
    }
    const supabaseUser = data.user;
    const user = await prisma.user.create({
      data: {
        supabaseId: supabaseUser.id,
        email: supabaseUser.email,
        name,
      },
    });
    res.status(201).json({ user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export { signin, signup };
