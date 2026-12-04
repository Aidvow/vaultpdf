"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";

type InputUnit = "mm" | "in" | "pt";

export function PaperSizeConverter() {
  const [unit, setUnit] = useState<InputUnit>("mm");
  const [widthVal, setWidthVal] = useState("210");
  const [heightVal, setHeightVal] = useState("297");
  const [dpi, setDpi] = useState(300);

  const rawW = Math.max(0, Number(widthVal) || 0);
  const rawH = Math.max(0, Number(heightVal) || 0);

  // Convert input to PostScript points (72 pt = 1 inch = 25.4 mm)
  function toPoints(v: number, u: InputUnit): number {
    if (u === "pt") return v;
    if (u === "in") return v * 72;
    return (v / 25.4) * 72;
  }

  const ptW = toPoints(rawW, unit);
  const ptH = toPoints(rawH, unit);
  const inW = ptW / 72;
  const inH = ptH / 72;
  const mmW = inW * 25.4;
  const mmH = inH * 25.4;
  const pxW = Math.round(inW * dpi);
  const pxH = Math.round(inH * dpi);

  function loadPreset(wMm: string, hMm: string) {
    setUnit("mm");
    setWidthVal(wMm);
    setHeightVal(hMm);
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Calculator className="h-4 w-4 text-blue-600" />
          <h2 className="text-base font-semibold text-slate-900">
            Live PDF Dimension & Print DPI Converter
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: "A4", w: "210", h: "297" },
            { label: "US Letter", w: "215.9", h: "279.4" },
            { label: "US Legal", w: "215.9", h: "355.6" },
            { label: "A5", w: "148", h: "210" },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => loadPreset(preset.w, preset.h)}
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div>
          <label
            htmlFor="conv-unit"
            className="block text-xs font-medium text-slate-700"
          >
            Input Unit
          </label>
          <select
            id="conv-unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value as InputUnit)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500"
          >
            <option value="mm">Millimeters (mm)</option>
            <option value="in">Inches (in)</option>
            <option value="pt">PDF Points (pt)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="conv-w"
            className="block text-xs font-medium text-slate-700"
          >
            Width ({unit})
          </label>
          <input
            id="conv-w"
            type="number"
            step="any"
            min="0"
            value={widthVal}
            onChange={(e) => setWidthVal(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="conv-h"
            className="block text-xs font-medium text-slate-700"
          >
            Height ({unit})
          </label>
          <input
            id="conv-h"
            type="number"
            step="any"
            min="0"
            value={heightVal}
            onChange={(e) => setHeightVal(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="conv-dpi"
            className="block text-xs font-medium text-slate-700"
          >
            Target Print DPI
          </label>
          <select
            id="conv-dpi"
            value={dpi}
            onChange={(e) => setDpi(Number(e.target.value))}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500"
          >
            <option value={72}>72 DPI (Screen / Web)</option>
            <option value={150}>150 DPI (Lightweight Scans)</option>
            <option value={200}>200 DPI (Crisp Office Print)</option>
            <option value={300}>300 DPI (Press / Publishing)</option>
          </select>
        </div>
      </div>

      {/* Live Output Metrics */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
            Millimeters
          </p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900">
            {mmW.toFixed(1)} × {mmH.toFixed(1)} mm
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
            Inches
          </p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900">
            {inW.toFixed(2)} × {inH.toFixed(2)} in
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
            PDF Points (72/in)
          </p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900">
            {ptW.toFixed(1)} × {ptH.toFixed(1)} pt
          </p>
        </div>
        <div className="rounded-xl border border-blue-200/80 bg-blue-50/50 p-3.5">
          <p className="text-[11px] font-medium uppercase tracking-wider text-blue-700">
            Pixels @ {dpi} DPI
          </p>
          <p className="mt-1 font-mono text-sm font-semibold text-blue-950">
            {pxW} × {pxH} px
          </p>
        </div>
      </div>
    </div>
  );
}
