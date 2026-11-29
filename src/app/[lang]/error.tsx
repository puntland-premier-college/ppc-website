"use client";

import { useParams } from "next/navigation";
import { useEffect } from "react";
import { RotateCcw } from "lucide-react";

const copy = {
  en: { title: "Something went wrong", text: "An unexpected error occurred while loading this page. Please try again.", retry: "Try again", home: "Go to homepage" },
  so: { title: "Wax baa khaldamay", text: "Cillad lama filaan ah ayaa dhacday markii boggan la soo rarayay. Fadlan mar kale isku day.", retry: "Mar kale isku day", home: "Tag bogga hore" },
};

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const params = useParams<{ lang: string }>();
  const lang = params?.lang === "so" ? "so" : "en";
  const t = copy[lang];

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[55vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="eyebrow justify-center">Error</p>
      <h1 className="mt-4 text-4xl font-semibold text-navy-900">{t.title}</h1>
      <p className="mt-4 text-muted">{t.text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-[2px] bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-700"
        >
          <RotateCcw aria-hidden className="size-4" />
          {t.retry}
        </button>
        <a href={`/${lang}`} className="inline-flex items-center rounded-[2px] border border-navy-900 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-navy-900 hover:text-white">
          {t.home}
        </a>
      </div>
    </section>
  );
}
