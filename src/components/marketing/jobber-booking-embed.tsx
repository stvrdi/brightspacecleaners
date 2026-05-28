"use client";

import { useEffect } from "react";

const CLIENTHUB_ID = "641e5690-1fd9-496d-9ad2-aa37fd0a2cef-4721327";
const FORM_URL =
  "https://clienthub.getjobber.com/client_hubs/641e5690-1fd9-496d-9ad2-aa37fd0a2cef/public/work_request/embedded_work_request_form?form_id=4721327";
const CSS_URL =
  "https://d3ey4dbjkt2f6s.cloudfront.net/assets/external/work_request_embed.css";
const SCRIPT_URL =
  "https://d3ey4dbjkt2f6s.cloudfront.net/assets/static_link/work_request_embed_snippet.js";

export function JobberBookingEmbed() {
  useEffect(() => {
    if (!document.querySelector(`link[href="${CSS_URL}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = CSS_URL;
      link.media = "screen";
      document.head.appendChild(link);
    }

    if (!document.querySelector(`script[src="${SCRIPT_URL}"]`)) {
      const script = document.createElement("script");
      script.src = SCRIPT_URL;
      script.setAttribute("clienthub_id", CLIENTHUB_ID);
      script.setAttribute("form_url", FORM_URL);
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div
      id={CLIENTHUB_ID}
      className="jobber-embed-container min-h-[800px] w-full max-w-full overflow-x-hidden"
    />
  );
}
