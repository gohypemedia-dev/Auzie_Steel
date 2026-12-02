"use client";

import { useState } from "react";

interface PdfDownloadButtonProps {
  href: string;
  label?: string;
  className?: string;
  iconClassName?: string;
}

export default function PdfDownloadButton({
  href,
  label = "Download Brochure",
  className = "",
  iconClassName = "w-4 h-4",
}: PdfDownloadButtonProps) {
  const [downloading, setDownloading] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (downloading) return;

    setDownloading(true);
    setTimeout(() => {
      // Trigger download & open PDF
      const link = document.createElement("a");
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.download = href.split("/").pop() || "brochure.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloading(false);
    }, 900);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      aria-busy={downloading}
      className={className}
    >
      {downloading ? (
        <>
          <svg
            className={`${iconClassName} animate-spin`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
          >
            <circle cx="12" cy="12" r="9" className="opacity-25" />
            <path d="M12 3a9 9 0 0 1 9 9" className="opacity-90" />
          </svg>
          <span>Downloading...</span>
        </>
      ) : (
        <>
          <svg
            className={iconClassName}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 15V3M6 9l6 6 6-6M3 20h18" />
          </svg>
          <span>{label}</span>
        </>
      )}
    </a>
  );
}
