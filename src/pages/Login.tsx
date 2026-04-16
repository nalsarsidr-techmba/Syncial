import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (isSignUp) {
      const { error } = await signUp(email, password);
      if (error) {
        toast.error(error.message);
      } else {
        toast.success("Check your email to confirm your account");
      }
    } else {
      const { error } = await signIn(email, password);
      if (error) {
        toast.error(error.message);
      } else {
        toast.success("Logged in successfully");
        navigate("/dashboard");
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="container mx-auto max-w-xl px-4 py-16">
        <section className="border border-border p-8">
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
            Account access
          </p>
          <h1 className="mt-2 font-display text-5xl">
            {isSignUp ? "Create Account" : "Login"}
          </h1>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <input
              className="h-11 w-full border border-border bg-background px-4 text-sm outline-none placeholder:text-muted-foreground focus:border-foreground"
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              className="h-11 w-full border border-border bg-background px-4 text-sm outline-none placeholder:text-muted-foreground focus:border-foreground"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
            <button
              type="submit"
              disabled={loading}
              className="h-11 w-full border border-foreground bg-foreground text-xs uppercase tracking-[0.2em] text-background disabled:opacity-50"
            >
              {loading ? "Please wait..." : isSignUp ? "Create Account" : "Continue"}
            </button>
          </form>

          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="mt-6 w-full text-center text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground"
          >
            {isSignUp ? "Already have an account? Login" : "Don't have an account? Sign up"}
          </button>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Login;
