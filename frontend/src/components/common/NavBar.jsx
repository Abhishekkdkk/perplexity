import { useState } from "react";
import {
  Menu,
  X,
  User,
  LogOut,
  Mail,
  Lock,
  UserRound,
  Globe,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";

const NavBar = ({ onMenuClick, onLogout }) => {
  const { user, signup, login, loginWithGoogle, logout } = useAuth();

  const [authMode, setAuthMode] = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // =========================
  // OPEN LOGIN
  // =========================

  const openLogin = () => {
    setError("");

    setFormData({
      name: "",
      email: "",
      password: "",
    });

    setAuthMode("login");
  };

  // =========================
  // OPEN SIGNUP
  // =========================

  const openSignup = () => {
    setError("");

    setFormData({
      name: "",
      email: "",
      password: "",
    });

    setAuthMode("signup");
  };

  // =========================
  // CLOSE AUTH MODAL
  // =========================

  const closeAuth = () => {
    if (loading) return;

    setAuthMode(null);
    setError("");

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  // =========================
  // FORM INPUT
  // =========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  // =========================
  // LOGIN / SIGNUP
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!formData.email || !formData.password) {
      setError("Email and password are required.");
      return;
    }

    if (authMode === "signup" && !formData.name.trim()) {
      setError("Name is required.");
      return;
    }

    setLoading(true);

    try {
      if (authMode === "signup") {
        const data = await signup({
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password,
        });
        closeAuth();
      } else {
        await login({
          email: formData.email.trim(),
          password: formData.password,
        });
      }

      closeAuth();
    } catch (err) {
      console.error("Authentication error:", err);

      setError(err?.message || "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // GOOGLE LOGIN
  // =========================

  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      await loginWithGoogle();

      /*
       * Google OAuth redirects the browser away
       * from the application, so AuthContext's
       * onAuthStateChange handles the session
       * when the user comes back.
       */
    } catch (err) {
      console.error("Google authentication error:", err);

      setError(err?.message || "Google authentication failed.");

      setLoading(false);
    }
  };

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = async () => {
    try {
      setShowUserMenu(false);
      await logout();
      window.location.reload();
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  // =========================
  // USER DISPLAY NAME
  // =========================

  const getUserName = () => {
    if (!user) return "";

    return (
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      user.email?.split("@")[0] ||
      "User"
    );
  };

  // =========================
  // USER INITIAL
  // =========================

  const getUserInitial = () => {
    const name = getUserName();

    return name ? name.charAt(0).toUpperCase() : "U";
  };

  return (
    <>
      {/* =====================================
          NAVBAR
      ====================================== */}

      <header className="relative z-50 flex h-16 shrink-0 items-center justify-between border-b border-zinc-200 bg-white px-4">
        {/* LEFT */}

        <div className="flex items-center gap-3">
          {/* Mobile menu */}

          <button
            type="button"
            onClick={onMenuClick}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Logo */}

          <button
            type="button"
            className="text-lg font-semibold tracking-tight text-zinc-900"
          >
            Perplexity Clone
          </button>
        </div>

        {/* RIGHT */}

        {!user ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openLogin}
              className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-900"
            >
              Log in
            </button>

            <button
              type="button"
              onClick={openSignup}
              className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800"
            >
              Sign up
            </button>
          </div>
        ) : (
          /* =========================
             LOGGED-IN USER
          ========================== */

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowUserMenu((prev) => !prev)}
              className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white p-1 pr-3 transition hover:bg-zinc-50"
            >
              {/* Avatar */}

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 text-sm font-medium text-white">
                {getUserInitial()}
              </div>

              <span className="hidden max-w-[160px] truncate text-sm font-medium text-zinc-800 sm:block">
                {getUserName()}
              </span>
            </button>

            {/* User dropdown */}

            {showUserMenu && (
              <div className="absolute right-0 top-12 w-64 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-lg">
                <div className="border-b border-zinc-100 px-4 py-3">
                  <p className="truncate text-sm font-medium text-zinc-900">
                    {getUserName()}
                  </p>

                  <p className="mt-1 truncate text-xs text-zinc-500">
                    {user.email}
                  </p>
                </div>

                <div className="p-1">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-zinc-700 transition hover:bg-zinc-100"
                  >
                    <LogOut className="h-4 w-4" />

                    <span>Log out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </header>

      {/* =====================================
          AUTH MODAL
      ====================================== */}

      {authMode && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/30 px-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !loading) {
              closeAuth();
            }
          }}
        >
          <div className="relative w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl">
            {/* CLOSE */}

            <button
              type="button"
              onClick={closeAuth}
              disabled={loading}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <X className="h-5 w-5" />
            </button>

            {/* TITLE */}

            <div className="mb-6 pr-8">
              <h2 className="text-xl font-semibold text-zinc-900">
                {authMode === "login" ? "Welcome back" : "Create your account"}
              </h2>

              <p className="mt-1 text-sm text-zinc-500">
                {authMode === "login"
                  ? "Log in to continue."
                  : "Create an account to get started."}
              </p>
            </div>

            {/* ERROR */}

            {error && (
              <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* GOOGLE */}

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-800 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Globe className="h-4 w-4" />

              {loading ? "Please wait..." : "Continue with Google"}
            </button>

            {/* DIVIDER */}

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-zinc-200" />

              <span className="text-xs text-zinc-400">OR</span>

              <div className="h-px flex-1 bg-zinc-200" />
            </div>

            {/* FORM */}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* NAME */}

              {authMode === "signup" && (
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-zinc-700">
                    Name
                  </label>

                  <div className="relative">
                    <UserRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      disabled={loading}
                      autoComplete="name"
                      className="h-11 w-full rounded-xl border border-zinc-200 bg-white pl-10 pr-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:bg-zinc-50"
                    />
                  </div>
                </div>
              )}

              {/* EMAIL */}

              <div>
                <label className="mb-1.5 block text-sm font-medium text-zinc-700">
                  Email
                </label>

                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    disabled={loading}
                    autoComplete="email"
                    className="h-11 w-full rounded-xl border border-zinc-200 bg-white pl-10 pr-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:bg-zinc-50"
                  />
                </div>
              </div>

              {/* PASSWORD */}

              <div>
                <label className="mb-1.5 block text-sm font-medium text-zinc-700">
                  Password
                </label>

                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    disabled={loading}
                    autoComplete={
                      authMode === "login" ? "current-password" : "new-password"
                    }
                    className="h-11 w-full rounded-xl border border-zinc-200 bg-white pl-10 pr-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:bg-zinc-50"
                  />
                </div>
              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                disabled={loading}
                className="flex h-11 w-full items-center justify-center rounded-xl bg-black text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "Please wait..."
                  : authMode === "login"
                    ? "Log in"
                    : "Create account"}
              </button>
            </form>

            {/* SWITCH LOGIN / SIGNUP */}

            <div className="mt-5 text-center text-sm text-zinc-500">
              {authMode === "login" ? (
                <>
                  Don't have an account?{" "}
                  <button
                    type="button"
                    onClick={openSignup}
                    disabled={loading}
                    className="font-medium text-zinc-900 hover:underline disabled:opacity-50"
                  >
                    Sign up
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={openLogin}
                    disabled={loading}
                    className="font-medium text-zinc-900 hover:underline disabled:opacity-50"
                  >
                    Log in
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NavBar;
