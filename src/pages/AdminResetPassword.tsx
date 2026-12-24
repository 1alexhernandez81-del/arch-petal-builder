import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AdminCard from "@/components/admin/AdminCard";
import PasswordField from "@/components/admin/PasswordField";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";
import { supabase } from "@/integrations/supabase/client";

const AdminResetPassword = () => {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState<"checking" | "ready" | "expired" | "done">("checking");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  useSEO({ title: "New password | Arch & Petal Co.", description: "Admin", noindex: true });

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setState("ready");
    });
    // The link may already have been read before this page loaded, so check for its session too.
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) setState((s) => (s === "checking" ? "ready" : s));
    });
    const timer = setTimeout(() => setState((s) => (s === "checking" ? "expired" : s)), 5000);
    return () => {
      subscription.unsubscribe();
      clearTimeout(timer);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    setState("done");
    setTimeout(() => navigate("/admin", { replace: true }), 1200);
  };

  if (state === "expired") {
    return (
      <AdminCard title="This link has expired" intro="Reset links work once and for a short time. Ask for a new one.">
        <Button asChild size="lg" className="w-full">
          <Link to="/admin/forgot-password">Send a new link</Link>
        </Button>
      </AdminCard>
    );
  }

  return (
    <AdminCard
      title={state === "done" ? "Password saved" : "Set a new password"}
      intro={state === "checking" ? "Checking your link..." : state === "done" ? "Opening your inquiries..." : "Use at least 8 characters."}
    >
      {state === "ready" && (
        <form onSubmit={handleSubmit} className="space-y-5">
          <PasswordField id="r-password" label="New password" value={password} onChange={setPassword} autoComplete="new-password" minLength={8} />
          {error && <p role="alert" className="font-body text-sm text-destructive">{error}</p>}
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? "Saving..." : "Save password"}
          </Button>
        </form>
      )}
    </AdminCard>
  );
};

export default AdminResetPassword;
