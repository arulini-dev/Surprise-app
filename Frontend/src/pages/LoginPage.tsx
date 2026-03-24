import { useState } from "react";

interface LoginProps {
  onSwitchToRegister: () => void;
}

export default function Login({ onSwitchToRegister }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Simulate login API
    await new Promise((r) => setTimeout(r, 1000));

    // Dummy check
    if (email === "newuser@example.com") {
      setError("User does not exist. Please register.");
    } else if (!email || !password) {
      setError("Please fill in all fields.");
    } else {
      alert("Logged in successfully!");
      // Here, call your auth API
    }

    setLoading(false);
  };

  return (
    <div className="w-full max-w-md p-8 rounded-2xl shadow-elevated bg-card">
      <h2 className="text-2xl font-display mb-6 text-center">Login</h2>
      <form className="space-y-5" onSubmit={handleLogin}>
        {error && (
          <div className="text-destructive text-sm text-center">{error}</div>
        )}
        <div>
          <label htmlFor="email" className="block mb-1 font-medium text-sm">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="password" className="block mb-1 font-medium text-sm">
            Password
          </label>
          <input
            id="password"
            type="password"
            className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 rounded-lg bg-gradient-gold text-gradient-gold font-semibold shadow-gold hover:opacity-90 transition-opacity"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
        <button
          type="button"
          className="w-full py-2 mt-2 rounded-lg bg-muted text-muted-foreground hover:bg-muted-foreground hover:text-muted transition-colors"
          onClick={() => alert("Forgot password flow")}
        >
          Forgot Password?
        </button>
        <button
          type="button"
          className="w-full py-2 mt-2 rounded-lg bg-muted text-muted-foreground hover:bg-muted-foreground hover:text-muted transition-colors"
          onClick={() => alert("Google auth flow")}
        >
          Continue with Google
        </button>
      </form>
      <p className="text-sm text-muted-foreground mt-4 text-center">
        New user?{" "}
        <span
          className="text-primary font-semibold cursor-pointer"
          onClick={onSwitchToRegister}
        >
          Register
        </span>
      </p>
    </div>
  );
}