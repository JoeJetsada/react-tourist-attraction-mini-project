import { useEffect, useState } from "react";
import { copyTextToClipboard } from "../utils/clipboard";

export function CopyTripLinkButton({ tripUrl, tripTitle }) {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) {
      return undefined;
    }

    const resetCopiedStatus = window.setTimeout(() => setIsCopied(false), 1500);
    return () => window.clearTimeout(resetCopiedStatus);
  }, [isCopied]);

  const copyTripLink = async () => {
    try {
      await copyTextToClipboard(tripUrl);
      setIsCopied(true);
    } catch {
      setIsCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={copyTripLink}
      aria-label={
        isCopied
          ? `คัดลอกลิงก์ ${tripTitle} แล้ว`
          : `คัดลอกลิงก์ ${tripTitle}`
      }
      title={isCopied ? "คัดลอกแล้ว" : "คัดลอกลิงก์"}
      className="col-start-2 row-start-2 grid h-[38px] w-[38px] place-items-center self-end rounded-full border-2 border-[#4bb3ed] text-[#3ba5df] transition-colors hover:bg-[#3ba5df] hover:text-white md:col-auto md:row-auto md:h-[42px] md:w-[42px] md:self-center"
    >
      <svg
        className="h-[27px] w-[27px] fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M10.6 13.4a3.4 3.4 0 0 0 4.8 0l3-3a3.4 3.4 0 0 0-4.8-4.8l-1.7 1.7" />
        <path d="M13.4 10.6a3.4 3.4 0 0 0-4.8 0l-3 3a3.4 3.4 0 0 0 4.8 4.8l1.7-1.7" />
      </svg>
    </button>
  );
}
