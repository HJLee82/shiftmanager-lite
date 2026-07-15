"use client";

import { useState } from "react";
import { toPng } from "html-to-image";

type Props = {
  targetRef: React.RefObject<HTMLDivElement | null>;
  weekRange: string;
};

export default function ScheduleExportButton({ targetRef, weekRange }: Props) {
  const [isGenerating, setIsGenerating] = useState(false);

  function getFileName(): string {
    const sanitized = weekRange.replace(/\//g, "-");
    return `schedule_${sanitized}.png`;
  }

  async function captureImage(): Promise<Blob | null> {
    if (!targetRef.current) return null;

    const dataUrl = await toPng(targetRef.current, {
      backgroundColor: "#ffffff",
      pixelRatio: 2,
    });

    const res = await fetch(dataUrl);
    return await res.blob();
  }

  async function handleShare() {
    setIsGenerating(true);
    try {
      const blob = await captureImage();
      if (!blob) return;

      const file = new File([blob], getFileName(), { type: "image/png" });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `Weekly Schedule ${weekRange}`,
          files: [file],
        });
      } else {
        handleDownload(blob);
      }
    } catch (error) {
      console.error("Share failed:", error);
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleDownload(blob?: Blob) {
    setIsGenerating(true);
    try {
      const imageBlob = blob ?? (await captureImage());
      if (!imageBlob) return;

      const url = URL.createObjectURL(imageBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = getFileName();
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={handleShare}
        disabled={isGenerating}
        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm disabled:opacity-50"
      >
        {isGenerating ? "Generating..." : "Share Schedule"}
      </button>
      <button
        onClick={() => handleDownload()}
        disabled={isGenerating}
        className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 text-sm disabled:opacity-50"
      >
        Save as Image
      </button>
    </div>
  );
}