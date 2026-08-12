import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase.js";
import axios from "axios";

const AuthContext = createContext(null);

const API_URL = import.meta.env.VITE_BACKEND_BASE_URL;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================
  // INITIAL SESSION
  // =========================

  useEffect(() => {
    let mounted = true;

    const getSession = async () => {
      try {
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error) {
          console.error("Session error:", error);
        }

        if (!mounted) return;

        setSession(session);
        setUser(session?.user ?? null);
      } catch (error) {
        console.error("Failed to get session:", error);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    getSession();

    // =========================
    // AUTH STATE LISTENER
    // =========================

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;

     // console.log("Auth event:", event);

      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);
  useEffect(() => {
    if (!session?.access_token) return;

    const syncUser = async () => {
      try {
        const response = await axios.post(
          `${API_URL}/api/auth/sync-user`,
          {},
          {
            headers: {
              Authorization: `Bearer ${session.access_token}`,
            },
          },
        );

       // console.log("User synced:", response.data);
      } catch (error) {
        console.error(
          "Failed to sync user:",
          error.response?.data || error.message,
        );
      }
    };

    syncUser();
  }, [session]);
  // =========================
  // SIGN UP
  // =========================

  const signup = async ({ name, email, password }) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_BASE_URL}/api/auth/signup`,
        {
          name,
          email,
          password,
        },
      );

      //console.log("Signup response:", response.data);

      // Backend created:
      // 1. Supabase Auth user
      // 2. Prisma User

      // Now log the user in
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Signup error:", error);

      throw new Error(
        error.response?.data?.error ||
          error.response?.data?.message ||
          error.message ||
          "Signup failed",
      );
    }
  };

  // =========================
  // LOGIN
  // =========================

  const login = async ({ email, password }) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  };

  // =========================
  // GOOGLE LOGIN
  // =========================

  const loginWithGoogle = async () => {
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin,
        },
      });

      if (error) {
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Google authentication error:", error);
      throw error;
    }
  };

  // =========================
  // LOGOUT
  // =========================

  const logout = async () => {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      setUser(null);
      setSession(null);
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        signup,
        login,
        loginWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// =========================
// useAuth HOOK
// =========================

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
