import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import type { QuerySnapshot, DocumentData } from "firebase/firestore";  // ← type-only import fixes error 1

import { db } from "./firebase";                                          // ← error 2: make sure firebase.ts EXISTS in src/
import "./styles.css";

import SplashScreen from "./components/SplashScreen";
import ViewPage     from "./pages/ViewPage";
import AddPage      from "./pages/AddPage";
import AllPage      from "./pages/AllPage";

// ── Types ─────────────────────────────────────────────────────────────────────

export type UserSentence = {
  id:        string;
  text:      string;
  author:    string;
  createdAt: number;
};

type Page = "view" | "add" | "all";

// ── Default sentences ─────────────────────────────────────────────────────────
// NOT exported from this file (fixes react-refresh error 3).
// Any other file that needs them should import from ./data/defaultSentences

import { defaultSentences } from "./data/defaultSentences";              // ← error 4 & 5: create this file (see below)

// ── Component ─────────────────────────────────────────────────────────────────

export default function App() {
  const [showSplash,    setShowSplash]    = useState<boolean>(true);
  const [page,          setPage]          = useState<Page>("view");
  const [userSentences, setUserSentences] = useState<UserSentence[]>([]);
  const [loading,       setLoading]       = useState<boolean>(true);
  const [history,       setHistory]       = useState<string[]>([]);
  const [current,       setCurrent]       = useState<string>(
    () => defaultSentences[Math.floor(Math.random() * defaultSentences.length)]
  );

  // Firestore realtime listener
  useEffect(() => {
    const q = query(
      collection(db, "sentences"),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot: QuerySnapshot<DocumentData>) => {
        const rows: UserSentence[] = snapshot.docs.map((doc) => ({
          id:        doc.id,
          text:      doc.data().text      as string,
          author:    doc.data().author    as string,
          createdAt: (doc.data().createdAt?.seconds as number) ?? 0,
        }));
        setUserSentences(rows);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Random picker
  const getRandom = () => {
    const allTexts = [
      ...defaultSentences,
      ...userSentences.map((s) => s.text),
    ];
    let pool = allTexts.filter((s) => !history.includes(s));
    if (pool.length === 0) { setHistory([]); pool = allTexts; }
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setCurrent(pick);
    setHistory((prev) => [...prev.slice(-9), pick]);
  };

  // Write to Firestore
  const addSentence = async (text: string, author: string): Promise<void> => {
    await addDoc(collection(db, "sentences"), {
      text,
      author:    author.trim() || "مجهول",
      createdAt: serverTimestamp(),
    });
  };

  return (
    <div className="app-container">

      {showSplash && <SplashScreen onDone={() => setShowSplash(false)} />}

      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="blob blob-4" />

      <nav>
        <div className="nav top-left" onClick={() => setPage("view")}>
          <span className="nav-emoji">🎁</span>
          <span className="nav-tooltip">العرض</span>
        </div>
        <div className="nav top-right" onClick={() => setPage("add")}>
          <span className="nav-emoji">✦</span>
          <span className="nav-tooltip">إضافة جملة</span>
        </div>
        <div className="nav bottom-right" onClick={() => setPage("all")}>
          <span className="nav-emoji">📜</span>
          <span className="nav-tooltip">كل الجمل</span>
        </div>
      </nav>

      <div className="content-layer">
        {page === "view" && <ViewPage current={current} onNext={getRandom} />}
        {page === "add"  && <AddPage  onAdd={addSentence} />}
        {page === "all"  && (
          <AllPage
            defaults={defaultSentences}
            userSentences={userSentences}
            loading={loading}
          />
        )}
      </div>

    </div>
  );
}