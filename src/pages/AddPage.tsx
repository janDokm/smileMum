import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  onAdd: (text: string, author: string) => Promise<void>;
};

export default function AddPage({ onAdd }: Props) {
  const [text, setText] = useState("");
  const [nameMode, setNameMode] = useState<"anon" | "named">("anon");
  const [authorInput, setAuthorInput] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const handleAdd = async () => {
    if (!text.trim() || status === "loading") return;
    setStatus("loading");
    const author = nameMode === "anon" ? "مجهول" : authorInput.trim() || "مجهول";
    try {
      await onAdd(text.trim(), author);
      setText("");
      setAuthorInput("");
      setStatus("done");
      setTimeout(() => setStatus("idle"), 2400);
    } catch {
      setStatus("idle");
    }
  };

  return (
    <motion.div
      className="add-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div>
        <span className="add-label">إضافة جديدة</span>
        <p className="add-title">أضف كلمةً تلمس القلب</p>
      </div>

      <textarea
        className="textarea"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="اكتب شيئًا جميلاً…"
        rows={4}
        disabled={status === "loading"}
      />

      {/* Author toggle */}
      <div className="author-toggle-row">
        <button
          className={`author-toggle-btn ${nameMode === "anon" ? "active" : ""}`}
          onClick={() => setNameMode("anon")}
          type="button"
        >
           "مجهول"
        </button>
        <button
          className={`author-toggle-btn ${nameMode === "named" ? "active" : ""}`}
          onClick={() => setNameMode("named")}
          type="button"
        >
          باسمي
        </button>
      </div>

      <AnimatePresence>
        {nameMode === "named" && (
          <motion.input
            key="author-input"
            className="input"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            value={authorInput}
            onChange={(e) => setAuthorInput(e.target.value)}
            placeholder="اسمك…"
            disabled={status === "loading"}
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {status === "done" ? (
          <motion.div
            key="done"
            className="add-success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            ✦ تمّت الإضافة بنجاح
          </motion.div>
        ) : (
          <motion.button
            key="btn"
            className="btn"
            onClick={handleAdd}
            disabled={status === "loading" || !text.trim()}
            style={{ alignSelf: "center", opacity: !text.trim() ? 0.5 : 1 }}
            exit={{ opacity: 0 }}
          >
            {status === "loading" ? "…" : "إضافة"}
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}