"use client";

import { useEffect, useState } from "react";

const SETMORE_URL = "https://sjdetail.setmore.com";

export default function BookButton({
  label = "Book appointment",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const scriptId = "setmore_script";
    const existing = document.getElementById(
      scriptId,
    ) as HTMLScriptElement | null;

    if (existing) {
      setReady(true);
      return;
    }

    const s = document.createElement("script");
    s.id = scriptId;
    s.type = "text/javascript";
    s.src =
      "https://assets.setmore.com/integration/websiteBooking/js/setmoreIframeLive.js";
    s.async = true;
    s.onload = () => setReady(true);
    document.body.appendChild(s);
  }, []);

  const openSetmore = () => {
    const trigger = document.getElementById(
      "Setmore_button_iframe",
    ) as HTMLAnchorElement | null;
    trigger?.click();
  };

  return (
    <>
      {/* Setmore trigger link */}
      <a
        id="Setmore_button_iframe"
        href={SETMORE_URL}
        style={{ display: "none" }}
      >
        Setmore
      </a>

      {/* CTA */}
      <a
        href={SETMORE_URL}
        onClick={(e) => {
          e.preventDefault();
          if (!ready) return;
          openSetmore();
        }}
        aria-disabled={!ready}
        className={[
          className,
          !ready ? "pointer-events-none opacity-70" : "",
        ].join(" ")}
      >
        {label}
      </a>
    </>
  );
}
