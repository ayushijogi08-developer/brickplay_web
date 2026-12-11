"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 700);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={[
                "fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-[4px] border border-[#DFB791]/45 bg-[#1F1C1B]/90 text-[#DFB791] shadow-lg backdrop-blur-sm transition-all duration-300 hover:bg-[#DFB791] hover:text-[#1F1C1B] sm:bottom-8 sm:right-8",
                visible
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-4 opacity-0",
            ].join(" ")}
        >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
    );
}