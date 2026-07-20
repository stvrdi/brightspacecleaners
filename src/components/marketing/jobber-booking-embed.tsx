"use client";

import { useEffect, useId, useRef } from "react";

const FORM_URL =
  "https://clienthub.getjobber.com/client_hubs/641e5690-1fd9-496d-9ad2-aa37fd0a2cef/public/work_request/embedded_work_request_form?form_id=4721327";
const CSS_URL =
  "https://d3ey4dbjkt2f6s.cloudfront.net/assets/external/work_request_embed.css";
const SCRIPT_URL =
  "https://d3ey4dbjkt2f6s.cloudfront.net/assets/static_link/work_request_embed_snippet.js";
/** Jobber's snippet keys off this exact element id. */
const CLIENTHUB_ID = "641e5690-1fd9-496d-9ad2-aa37fd0a2cef-4721327";

function ensureJobberAssets() {
  if (!document.querySelector(`link[href="${CSS_URL}"]`)) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = CSS_URL;
    link.media = "screen";
    document.head.appendChild(link);
  }
}

function loadJobberScript() {
  const existing = document.querySelector<HTMLScriptElement>(
    `script[src="${SCRIPT_URL}"]`,
  );
  if (existing) {
    existing.remove();
  }

  const script = document.createElement("script");
  script.src = SCRIPT_URL;
  script.setAttribute("clienthub_id", CLIENTHUB_ID);
  script.setAttribute("form_url", FORM_URL);
  document.body.appendChild(script);
}

export function JobberBookingEmbed() {
  const reactId = useId();
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    ensureJobberAssets();
    // Defer so the host div is in the DOM before Jobber's snippet runs.
    const frame = window.requestAnimationFrame(() => {
      if (mounted.current) loadJobberScript();
    });
    return () => {
      mounted.current = false;
      window.cancelAnimationFrame(frame);
    };
  }, [reactId]);

  return (
    <div
      id={CLIENTHUB_ID}
      className="jobber-embed-container min-h-[800px] w-full max-w-full overflow-x-hidden"
    />
  );
}
