"use client";

import { useState, type ReactNode } from "react";

const QUESTIONS = [
  {
    title: "You have a letter from “Bougrar Khati Doi”",
    ask: "Would you care to open it?",
    onNo: "Aha oitaa na to baba, say yes",
  },
  {
    title: "Do you believe in “Maktub”?",
    ask: "",
    onNo: "Ki bepar eto na na korteso kno?? hah?",
  },
];

export default function Envelope({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(0);
  const [saidNo, setSaidNo] = useState(false);
  const [left, setLeft] = useState(false);

  if (step === QUESTIONS.length) return children;

  const q = QUESTIONS[step];

  return (
    <div className="flex min-h-[80svh] flex-col items-center justify-center gap-6 px-4 text-center font-[family-name:var(--font-english),var(--font-bangla),serif] text-[#f3ead9]">
      {left ? (
        <>
          <p className="text-xl">That’s okay. It’s here whenever you want.</p>
          <button
            onClick={() => setLeft(false)}
            className="underline opacity-70"
          >
            Go back
          </button>
        </>
      ) : (
        <>
          {step === 0 && (
            <span aria-hidden="true" className="text-7xl">
              ✉
            </span>
          )}
          <h1 className="text-3xl leading-snug">{q.title}</h1>
          {q.ask && <p className="text-xl italic">{q.ask}</p>}

          <div className="flex gap-4">
            <button
              onClick={() => {
                setStep(step + 1);
                setSaidNo(false);
              }}
              className="rounded-sm bg-[#f3ead9] px-8 py-2 text-lg text-[#141b2b]"
            >
              Yes
            </button>
            <button
              onClick={() => setSaidNo(true)}
              className="rounded-sm border border-[#f3ead9]/50 px-8 py-2 text-lg"
            >
              No
            </button>
          </div>

          <p role="status" className="min-h-7 italic text-[#e8b978]">
            {saidNo ? q.onNo : ""}
          </p>
          <button
            onClick={() => setLeft(true)}
            className="underline opacity-70"
          >
            Not now
          </button>
        </>
      )}
    </div>
  );
}
