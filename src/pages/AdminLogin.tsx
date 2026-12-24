import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AdminCard, { adminField, adminLabel } from "@/components/admin/AdminCard";
import PasswordField from "@/components/admin/PasswordField";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";
import { supabase } from "@/integrations/supabase/client";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  useSEO({ title: "Sign in | Arch & Petal Co.", description: "Admin", noindex: true });

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      const { data } = await supabase.rpc("has_role", { _user_id: session.user.id, _role: "admin" });
      if (data) navigate("/admin", { replace: true });
    };
    checkSession();
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (signInError) {
        setError(
          signInError.message === "Invalid login credentials"
            ? "That email and password do not match. Check both and try again."
            : signInError.message,
        );
        return;
      }
      const { data: isAdmin } = await supabase.rpc("has_role", { _user_id: data.user.id, _role: "admin" });
      if (!isAdmin) {
        await supabase.auth.signOut();
        setError("This account does not have access to the inquiries.");
        return;
      }
      navigate("/admin", { replace: true });
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminCard title="Sign in" intro="See and answer your website inquiries.">
      <form onSubmit={handleLogin} className="space-y-5">
        <div>
          <label htmlFor="a-email" className={adminLabel}>Email</label>
          <input id="a-email" type="email" required autoComplete="username" className={adminField} value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <PasswordField id="a-password" label="Password" value={password} onChange={setPassword} autoComplete="current-password" />
        {error && <p role="alert" className="font-body text-sm text-destructive">{error}</p>}
        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </Button>
      </form>
      <Link to="/admin/forgot-password" className="inline-block font-body text-sm text-brand-bronze underline underline-offset-4 mt-6 py-1">
        Forgot your password?
      </Link>
    </AdminCard>
  );
};

export default AdminLogin;
