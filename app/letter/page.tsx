import type { Metadata } from "next";
import { Cormorant_Garamond, Tiro_Bangla } from "next/font/google";
import { redirect } from "next/navigation";
import { isUnlocked, lock } from "../actions";
import Envelope from "./Envelope";

const english = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-english",
  adjustFontFallback: false,
});
const bangla = Tiro_Bangla({
  subsets: ["bengali"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-bangla",
});

export const metadata: Metadata = {
  title: "For you",
  robots: { index: false, follow: false },
};

export const instant = false;

const DATE = "25 December 2026";
const GREETING = "সাদিয়া,";
const SIGN_OFF = "ওই যে,";
const NAME = "Bougrar Doi";

type Block = { text: string; kind?: "quote" | "alone" };

const styles = {
  plain: "",
  alone: "py-6 text-center",
  quote: "px-6 text-center italic text-[#5b5348]",
};

function getLetter(): Block[] {
  return (process.env.LETTER ?? "").split(/\r?\n\s*\r?\n/).map((p): Block => {
    const text = p.trim();
    if (text.startsWith("!"))
      return { text: text.slice(1).trim(), kind: "alone" };
    if (text.startsWith(">"))
      return { text: text.slice(1).trim(), kind: "quote" };
    return { text };
  });
}

export default async function LetterPage() {
  if (!(await isUnlocked())) redirect("/");

  return (
    <main
      className={`${english.variable} ${bangla.variable} min-h-svh bg-[#141b2b] px-4 py-10 md:py-20`}
    >
      <Envelope>
        <article className="mx-auto max-w-xl rounded-sm bg-[#f6efe0] px-7 py-12 font-[family-name:var(--font-english),var(--font-bangla),serif] text-xl leading-[1.9] text-[#2c2a35] shadow-2xl shadow-black/40 transition-opacity duration-1000 motion-reduce:transition-none md:px-16 md:py-16 starting:opacity-0">
          <p className="text-right text-base text-[#6f6658]">{DATE}</p>
          <p className="mt-8">{GREETING}</p>

          <div className="mt-6 space-y-6">
            {getLetter().map((block, i) => (
              <p
                key={i}
                className={`whitespace-pre-line ${styles[block.kind ?? "plain"]}`}
              >
                {block.text}
              </p>
            ))}
          </div>

          <footer className="mt-12 text-right">
            <p>{SIGN_OFF}</p>
            <p className="text-2xl italic">{NAME}</p>
            <span
              aria-hidden="true"
              className="mt-4 inline-block text-2xl text-[#a8874f]"
            >
              ✿
            </span>
          </footer>
        </article>
        <form action={lock} className="mt-10 text-center">
          <button className="text-lg text-[#f3ead9] underline opacity-70">
            Close the letter
          </button>
        </form>
      </Envelope>
    </main>
  );
}
