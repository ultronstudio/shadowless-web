"use client";

import { useMemo } from "react";
import { paymentQrMatrix } from "@/lib/payment-qr";

interface Props {
  payload: string;
  orderId: string;
  label: string;
  downloadLabel: string;
}

export default function PaymentQr({ payload, orderId, label, downloadLabel }: Props) {
  const matrix = useMemo(() => paymentQrMatrix(payload), [payload]);
  const quiet = 4;
  const size = matrix.length + quiet * 2;
  const path = matrix.flatMap((row, y) => row.map((dark, x) =>
    dark ? `M${x + quiet} ${y + quiet}h1v1h-1z` : "")).join("");

  function download() {
    // Render a PNG locally at integer pixels per module; no third-party service.
    const scale = 10;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size * scale;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#000";
    matrix.forEach((row, y) => row.forEach((dark, x) => {
      if (dark) context.fillRect((x + quiet) * scale, (y + quiet) * scale, scale, scale);
    }));
    const anchor = document.createElement("a");
    anchor.download = `shadowless-${orderId}.png`;
    anchor.href = canvas.toDataURL("image/png");
    anchor.click();
  }

  return (
    <div className="shrink-0">
      <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} shapeRendering="crispEdges" className="block bg-white w-48 h-auto max-w-full">
        <rect width={size} height={size} fill="#fff" />
        <path d={path} fill="#000" />
      </svg>
      <button type="button" onClick={download} className="block text-sm text-zinc-300 underline mt-2">{downloadLabel}</button>
    </div>
  );
}
