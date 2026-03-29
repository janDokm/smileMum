import { useEffect, useState } from "react";

type Props = {
  onDone: () => void;
};

export default function SplashScreen({ onDone }: Props) {
  const [phase, setPhase] = useState<"in" | "hold" | "out">("in");

  // Fade in on mount
  useEffect(() => {
    const t = setTimeout(() => setPhase("hold"), 80);
    return () => clearTimeout(t);
  }, []);

  const handleDismiss = () => {
    if (phase === "out") return;
    setPhase("out");
    setTimeout(onDone, 700);
  };

  return (
    <div
      className={`splash splash-${phase}`}
      onClick={handleDismiss}
      onTouchEnd={handleDismiss}
    >
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="blob blob-4" />

      <div className="splash-content">
        <div className="splash-emblem">✦</div>

        <h1 className="splash-title">إهداءٌ لكي</h1>

        <p className="splash-desc">
          كلماتٌ تُنير روحك وتُزهر في داخلك مع كل لحظة تأمّل <br />
         جُملٌ مُشرقة تُرافقك، وتُعيد إليك الأمل بنبضٍ جديد كلما احتجتَها.
        </p>

        <div className="splash-divider">
          <span className="splash-divider-dot" />
          <span className="splash-divider-line" />
          <span className="splash-divider-dot" />
        </div>

        <div className="splash-dedication">
          <span className="splash-dedication-label">حقوق الابداع تعود إلى:</span>
          <span className="splash-dedication-name">✦ لمياء حمدي ✦</span>
          <span className="splash-dedication-sub">أمّي الغالية — بكلّ المحبة والامتنان</span>
        </div>

        <p className="splash-hint">اضغط في أي مكان للبدء</p>
      </div>
    </div>
  );
}