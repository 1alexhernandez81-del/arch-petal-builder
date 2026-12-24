import { useState } from "react";
import { Link } from "react-router-dom";
import AdminCard, { adminField, adminLabel } from "@/components/admin/AdminCard";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";
import { supabase } from "@/integrations/supabase/client";

const AdminForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  useSEO({ title: "Reset password | Arch & Petal Co.", description: "Admin", noindex: true });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/admin/reset-password`,
    });
    if (resetError) {
      setError(resetError.message);
      setStatus("idle");
      return;
    }
    setStatus("sent");
  };

  return (
    <AdminCard
      title={status === "sent" ? "Check your email" : "Reset your password"}
      intro={
        status === "sent"
          ? `If ${email.trim()} is the sign-in email, a reset link is on its way. Look in spam if you do not see it.`
          : "Enter your sign-in email and we will send you a link to set a new password."
      }
    >
      {status !== "sent" && (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="f-email" className={adminLabel}>Email</label>
            <input id="f-email" type="email" required autoComplete="username" className={adminField} value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          {error && <p role="alert" className="font-body text-sm text-destructive">{error}</p>}
          <Button type="submit" size="lg" className="w-full" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send reset link"}
          </Button>
        </form>
      )}
      <Link to="/admin/login" className="inline-block font-body text-sm text-brand-bronze underline underline-offset-4 mt-6 py-1">
        Back to sign in
      </Link>
    </AdminCard>
  );
};

export default AdminForgotPassword;
