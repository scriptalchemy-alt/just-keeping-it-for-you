"use client";

import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect, type FormEvent } from "react";
import { Cormorant_Garamond, Noto_Nastaliq_Urdu } from "next/font/google";
import banner from "../assests/Gemini_Generated_Image_4afe0598e4153c51.jpeg";
import { unlock } from "./actions";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const urdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: "400",
});

const QUOTE =
  "Some things cannot be undone. Some words still deserve to be written.";

export default function Home() {
  const router = useRouter();
  const pathname = usePathname();

  const [value, setValue] = useState("");
  const [wrong, setWrong] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (pathname === "/") {
      setLoading(false);
      setWrong(false);
      setValue("");
    }
  }, [pathname]);

  async function open(e: FormEvent) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setWrong(false);

    try {
      const success = await unlock(value);

      if (!success) {
        setWrong(true);
        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 2500));

      router.push("/letter");
    } catch (error) {
      console.error(error);
      setWrong(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      className={`${serif.className} flex min-h-svh flex-col bg-[#141b2b] text-[#f3ead9] md:relative`}
    >
      <div className="relative h-[45svh] md:absolute md:inset-0 md:h-auto">
        <Image
          src={banner}
          alt="An empty wooden dock on a river at dusk, with one white flower"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#141b2b] via-transparent to-transparent md:bg-gradient-to-r md:via-[#141b2b]/80 md:via-35% md:to-65%" />
      </div>

      <section className="relative flex flex-1 flex-col justify-center px-8 pb-12 md:min-h-svh md:max-w-lg md:px-16">
        <h1 className="text-5xl tracking-[0.15em] md:text-6xl">MAKTUB</h1>

        <p
          lang="ur"
          dir="rtl"
          className={`${urdu.className} mt-2 self-start text-3xl leading-loose`}
        >
          مکتوب
        </p>

        <p className="text-xl italic text-[#f3ead9]/75">It is written.</p>

        <p className="mt-8 text-lg leading-relaxed">{QUOTE}</p>

        {loading ? (
          <p
            role="status"
            className="mt-10 animate-pulse text-xl italic motion-reduce:animate-none"
          >
            issh..aktu dhoirjo dhoro
          </p>
        ) : (
          <form onSubmit={open} className="mt-10">
            <label htmlFor="password" className="text-lg">
              Password
            </label>

            <div className="mt-2 flex items-end gap-4 border-b border-[#f3ead9]/40 focus-within:border-[#e8b978]">
              <input
                id="password"
                type="password"
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  setWrong(false);
                }}
                className="w-full bg-transparent py-2 text-xl outline-none"
              />

              <button type="submit" className="py-2 text-lg text-[#e8b978]">
                Open
              </button>
            </div>

            {wrong && (
              <p role="alert" className="mt-2 italic text-[#e8b978]">
                Uhu...eita na toh!
              </p>
            )}
          </form>
        )}
      </section>
    </main>
  );
}
