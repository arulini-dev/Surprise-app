import { useState } from "react";

interface RegisterProps {
  onSwitchToLogin: () => void;
}

export default function Register({ onSwitchToLogin }: RegisterProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    await new Promise((r) => setTimeout(r, 1000));

    // Dummy validation
    if (email === "existing@example.com") {
      setError("User already exists. Please login.");
    } else if (!name || !email || !password) {
      setError("Please fill in all fields.");
    } else {
      alert("Registered successfully!");
      // Call your register API here
    }

    setLoading(false);
  };

  return (
    <div className="w-full max-w-md p-8 rounded-2xl shadow-elevated bg-card">
      <h2 className="text-2xl font-display mb-6 text-center">Register</h2>
      <form className="space-y-5" onSubmit={handleRegister}>
        {error && (
          <div className="text-destructive text-sm text-center">{error}</div>
        )}
        <div>
          <label htmlFor="name" className="block mb-1 font-medium text-sm">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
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
          className="w-full py-2 rounded-lg bg-gradient-rose text-accent-foreground font-semibold shadow-gold hover:opacity-90 transition-opacity"
        >
          {loading ? "Registering..." : "Register"}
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
        Already have an account?{" "}
        <span
          className="text-primary font-semibold cursor-pointer"
          onClick={onSwitchToLogin}
        >
          Login
        </span>
      </p>
    </div>
  );
}