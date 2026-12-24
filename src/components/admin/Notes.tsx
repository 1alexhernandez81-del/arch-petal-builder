import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { InquiryNote } from "@/lib/inquiry";
import { adminField } from "./AdminCard";

const Notes = ({ inquiryId, userId }: { inquiryId: string; userId: string }) => {
  const [notes, setNotes] = useState<InquiryNote[] | null>(null);
  const [draft, setDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const { data, error: loadError } = await supabase
      .from("inquiry_notes")
      .select("*")
      .eq("inquiry_id", inquiryId)
      .order("created_at", { ascending: false });
    if (loadError) {
      setError("Could not load the notes.");
      return;
    }
    setNotes(data ?? []);
  }, [inquiryId]);

  useEffect(() => {
    load();
  }, [load]);

  const add = async () => {
    const content = draft.trim();
    if (!content || saving) return;
    setSaving(true);
    setError("");
    const { error: saveError } = await supabase.from("inquiry_notes").insert({ inquiry_id: inquiryId, user_id: userId, content });
    setSaving(false);
    if (saveError) {
      setError("That note did not save. Try again.");
      return;
    }
    setDraft("");
    load();
  };

  return (
    <section aria-labelledby="notes-title" className="bg-white border border-brand-beige p-5 sm:p-6">
      <h3 id="notes-title" className="font-heading text-2xl text-brand-onyx">Private notes</h3>
      <label htmlFor="note-text" className="sr-only">Add a note</label>
      <textarea
        id="note-text"
        rows={2}
        value={draft}
        placeholder="Quote sent, deposit paid, colors, anything to remember"
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) add();
        }}
        className={`${adminField} mt-4 resize-y placeholder:text-muted-foreground`}
      />
      <Button type="button" size="sm" className="mt-3" onClick={add} disabled={!draft.trim() || saving}>
        {saving ? "Saving..." : "Save note"}
      </Button>
      {error && <p role="alert" className="font-body text-sm text-destructive mt-3">{error}</p>}
      {notes && notes.length > 0 && (
        <ul className="mt-5 divide-y divide-brand-beige/70 border-t border-brand-beige/70">
          {notes.map((n) => (
            <li key={n.id} className="py-3">
              <p className="font-body text-[15px] text-brand-onyx whitespace-pre-line break-words">{n.content}</p>
              <p className="font-body text-xs text-muted-foreground mt-1">
                {new Date(n.created_at).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default Notes;
