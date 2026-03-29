import { motion } from "framer-motion";
import type { UserSentence } from "../App";

type Props = {
  defaults: string[];
  userSentences: UserSentence[];
  loading: boolean;
};

export default function AllPage({ defaults, userSentences, loading }: Props) {
  return (
    <motion.div
      className="scroll-container"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <h3>الافتراضية</h3>
      {defaults.map((s, i) => (
        <p key={i} className="dim">{s}</p>
      ))}

      <h3>من المجتمع</h3>

      {loading && (
        <p className="dim" style={{ opacity: 0.4, fontStyle: "italic" }}>
          جارٍ التحميل…
        </p>
      )}

      {!loading && userSentences.length === 0 && (
        <p className="dim" style={{ opacity: 0.4, fontStyle: "italic" }}>
          لا توجد جُمل مضافة بعد — كن أوّل من يُضيف!
        </p>
      )}

      {!loading && userSentences.map((s) => (
        <div key={s.id} className="community-row">
          <p className="community-text">{s.text}</p>
          <span className="community-author">— {s.author}</span>
        </div>
      ))}
    </motion.div>
  );
}