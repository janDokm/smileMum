import { motion } from "framer-motion";

type Props = {
  current: string;
  onNext: () => void;
};

export default function ViewPage({ current, onNext }: Props) {
  return (
    <div className="center">
      <motion.div
        key={current}
        initial={{ opacity: 0, y: 14, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="card"
        style={{ direction: "rtl" }}
      >
        {current}
      </motion.div>

      <motion.button
        className="btn"
        onClick={onNext}
        whileTap={{ scale: 0.93 }}
      >
        ✨
      </motion.button>
    </div>
  );
}