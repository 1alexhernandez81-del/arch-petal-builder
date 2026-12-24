import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import type { Inquiry, Status } from "@/lib/inquiry";

const REFRESH_MS = 60_000;

/** Checks the sign-in, loads every inquiry, and keeps the list fresh while the page is open. */
export const useInquiries = () => {
  const [inquiries, setInquiries] = useState<Inquiry[] | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const saving = useRef(0);
  const navigate = useNavigate();

  const load = useCallback(async () => {
    const { data, error: loadError } = await supabase
      .from("contact_submissions")
      .select("*")
      .order("created_at", { ascending: false });
    if (loadError) {
      setError("Could not load your inquiries. Check your connection and try again.");
      return;
    }
    // A refresh that started before a save would show the old status for a moment.
    if (saving.current > 0) return;
    setError("");
    setInquiries(data ?? []);
  }, []);

  useEffect(() => {
    let active = true;
    const start = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!active) return;
      if (!session) {
        navigate("/admin/login", { replace: true });
        return;
      }
      const { data: isAdmin, error: roleError } = await supabase.rpc("has_role", { _user_id: session.user.id, _role: "admin" });
      if (!active) return;
      if (roleError) {
        setError("Could not check your sign-in. Check your connection and try again.");
        return;
      }
      if (!isAdmin) {
        navigate("/admin/login", { replace: true });
        return;
      }
      setUserId(session.user.id);
      await load();
    };
    start();
    return () => {
      active = false;
    };
  }, [load, navigate]);

  useEffect(() => {
    if (!userId) return;
    const refresh = () => {
      if (document.visibilityState === "visible") load();
    };
    const timer = setInterval(refresh, REFRESH_MS);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [userId, load]);

  /** Shows the change right away and puts it back if the save fails. */
  const setStatus = useCallback(async (id: string, status: Status) => {
    let before: string | undefined;
    setInquiries((list) =>
      (list ?? []).map((i) => {
        if (i.id !== id) return i;
        before = i.status;
        return { ...i, status };
      }),
    );
    saving.current += 1;
    const { error: saveError } = await supabase.from("contact_submissions").update({ status }).eq("id", id);
    saving.current -= 1;
    if (saveError) {
      setInquiries((list) => (list ?? []).map((i) => (i.id === id && before !== undefined ? { ...i, status: before } : i)));
      return false;
    }
    return true;
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    navigate("/admin/login", { replace: true });
  }, [navigate]);

  return { inquiries, userId, error, reload: load, setStatus, signOut };
};
