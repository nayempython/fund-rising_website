"use client";

import { useState } from "react";
import { auth, googleProvider } from "@/firebase/firebase.config";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const syncUser = async (uid: string, email: string | null, displayName: string | null, idToken: string) => {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        uid,
        email,
        name: displayName,
        idToken,
      }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.message || "Failed to sync user session");
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, form.email, form.password);
      const firebaseUser = userCredential.user;
      const idToken = await firebaseUser.getIdToken();

      await syncUser(firebaseUser.uid, firebaseUser.email, firebaseUser.displayName, idToken);

      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;
      const idToken = await firebaseUser.getIdToken();

      await syncUser(firebaseUser.uid, firebaseUser.email, firebaseUser.displayName, idToken);

      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Google sign-in failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-light-bg)] flex items-center justify-center px-4">
      <form
        onSubmit={handleEmailLogin}
        className="relative z-10 bg-white shadow-xl rounded-2xl p-10 w-full max-w-md flex flex-col gap-4"
      >
        <h1 className="text-3xl font-bold text-[var(--color-navy)] text-center">Welcome Back</h1>
        <p className="text-[var(--color-muted)] text-center">Login to continue to FundRising</p>

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="p-3 border border-[var(--color-muted)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="p-3 border border-[var(--color-muted)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-[var(--color-primary)] text-white font-semibold py-3 rounded-lg hover:opacity-90 transition disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          className="flex items-center justify-center gap-2 border border-[var(--color-muted)] rounded-lg py-3 font-semibold hover:bg-gray-100 transition disabled:opacity-60"
        >
          <FcGoogle size={22} />
          Sign in with Google
        </button>

        <p className="text-[var(--color-muted)] text-center">
          Don&apos;t have an account?{" "}
          <a href="/register" className="text-[var(--color-primary)] font-semibold hover:underline">
            Register
          </a>
        </p>
      </form>
    </div>
  );
}