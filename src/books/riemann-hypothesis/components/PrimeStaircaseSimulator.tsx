import { useEffect, useMemo, useRef, useState } from 'react';
import {
  RIEMANN_ZEROS_50,
  LiOffset,
  computePrimeApproxRMSE,
  piExact,
  riemannPiApprox,
  riemannRFunction,
} from '../mathEngine';

export function PrimeStaircaseSimulator() {
  const [numZeros, setNumZeros] = useState<number>(8);
  const [maxX, setMaxX] = useState<number>(40);
  const [showLi, setShowLi] = useState<boolean>(true);
  const [canvasWidth, setCanvasWidth] = useState<number>(640);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w && w > 0) setCanvasWidth(Math.round(w));
    });
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  const rmseCurrent = useMemo(() => computePrimeApproxRMSE(maxX, numZeros), [maxX, numZeros]);
  const rmseZero = useMemo(() => computePrimeApproxRMSE(maxX, 0), [maxX]);
  const improvementPct = Math.max(0, Math.round(((rmseZero - rmseCurrent) / rmseZero) * 100));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const cssW = canvas.clientWidth || canvasWidth || 640;
    const cssH = cssW < 420 ? 245 : 310;
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Background
    ctx.fillStyle = '#08070b';
    ctx.fillRect(0, 0, cssW, cssH);

    const padL = 42;
    const padR = 18;
    const padT = 20;
    const padB = 34;
    const plotW = cssW - padL - padR;
    const plotH = cssH - padT - padB;

    const minX = 1.5;
    const maxY = piExact(maxX) + 3.5;

    const toPx = (x: number) => padL + ((x - minX) / (maxX - minX)) * plotW;
    const toPy = (y: number) => padT + plotH - (y / maxY) * plotH;

    // Grid lines
    ctx.strokeStyle = '#171720';
    ctx.lineWidth = 1;
    const xStep = maxX <= 35 ? 5 : 10;
    for (let gx = 5; gx <= maxX; gx += xStep) {
      const px = toPx(gx);
      ctx.beginPath();
      ctx.moveTo(px, padT);
      ctx.lineTo(px, padT + plotH);
      ctx.stroke();

      ctx.fillStyle = '#71717a';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(gx), px, padT + plotH + 16);
    }

    const yStep = maxY <= 15 ? 2 : 5;
    for (let gy = 0; gy <= maxY; gy += yStep) {
      const py = toPy(gy);
      ctx.beginPath();
      ctx.moveTo(padL, py);
      ctx.lineTo(padL + plotW, py);
      ctx.stroke();

      ctx.fillStyle = '#71717a';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(String(gy), padL - 8, py + 3);
    }

    // Axes
    ctx.strokeStyle = '#323240';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + plotH);
    ctx.lineTo(padL + plotW, padT + plotH);
    ctx.stroke();

    const samples = 420;

    // Optional Li(x) dashed baseline
    if (showLi) {
      ctx.strokeStyle = '#52525b';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let i = 0; i <= samples; i += 1) {
        const x = minX + ((maxX - minX) * i) / samples;
        const y = Math.max(0, LiOffset(x));
        const px = toPx(x);
        const py = toPy(y);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Smooth R(x) (N = 0) subtle line
    if (numZeros > 0) {
      ctx.strokeStyle = '#3f3f4e';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i <= samples; i += 1) {
        const x = minX + ((maxX - minX) * i) / samples;
        const y = Math.max(0, riemannRFunction(x));
        const px = toPx(x);
        const py = toPy(y);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    // Exact pi(x) staircase
    ctx.strokeStyle = '#8f9ba8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    let prevY = piExact(minX);
    ctx.moveTo(toPx(minX), toPy(prevY));
    for (let i = 1; i <= samples; i += 1) {
      const x = minX + ((maxX - minX) * i) / samples;
      const y = piExact(x);
      const px = toPx(x);
      if (y !== prevY) {
        ctx.lineTo(px, toPy(prevY));
        ctx.lineTo(px, toPy(y));
        prevY = y;
      } else {
        ctx.lineTo(px, toPy(y));
      }
    }
    ctx.stroke();

    // Riemann Explicit Formula Wave Sum pi_N(x)
    ctx.strokeStyle = '#f2f2f2';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= samples; i += 1) {
      const x = minX + ((maxX - minX) * i) / samples;
      const y = Math.max(0, riemannPiApprox(x, numZeros));
      const px = toPx(x);
      const py = toPy(y);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Axis title
    ctx.fillStyle = '#71717a';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('x', padL + plotW, padT + plotH + 28);
  }, [numZeros, maxX, showLi, canvasWidth]);

  const latestGamma = numZeros > 0 ? RIEMANN_ZEROS_50[numZeros - 1].toFixed(3) : null;

  return (
    <div className="my-6 rounded-lg border border-[#1f1f27] bg-[#0d0c12] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1b1b22] pb-3.5">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#8f9ba8]">
            INTERACTIVE 02 · EXPLICIT FORMULA WAVE SIMULATOR
          </span>
          <h4 className="mt-1 text-base font-semibold text-[#f2f2f2]">
            質數階梯逼近模擬器（即時疊加前 N 對非平凡零點）
          </h4>
        </div>
        <div className="flex items-center gap-2">
          {[30, 40, 65].map((lim) => (
            <button
              key={lim}
              type="button"
              onClick={() => setMaxX(lim)}
              className={`rounded border px-2.5 py-1 font-mono text-xs transition ${
                maxX === lim
                  ? 'border-[#e4e4e7] bg-[#1a1922] text-[#f2f2f2]'
                  : 'border-[#252530] bg-[#08070b] text-[#8f9ba8] hover:text-[#f2f2f2]'
              }`}
            >
              x ≤ {lim}
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="rounded-md border border-[#1c1c24] bg-[#08070b] p-4 md:col-span-8">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="rh-zero-slider" className="font-medium text-[#d4d4d8]">
              疊加非平凡零點對數 N
            </label>
            <span className="font-mono text-sm font-semibold text-[#f2f2f2]">
              N = {numZeros} 對
              {latestGamma ? `（最高頻率 γ = ${latestGamma}）` : '（純平滑基準 R(x)）'}
            </span>
          </div>
          <input
            id="rh-zero-slider"
            type="range"
            min={0}
            max={50}
            step={1}
            value={numZeros}
            onChange={(e) => setNumZeros(Number(e.target.value))}
            className="rh-slider mt-3 w-full"
          />
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#71717a]">
            <div className="flex gap-1.5">
              {[0, 3, 10, 25, 50].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setNumZeros(preset)}
                  className={`rounded border px-2 py-0.5 font-mono transition ${
                    numZeros === preset
                      ? 'border-[#e4e4e7] text-[#f2f2f2]'
                      : 'border-[#23232e] hover:border-[#3f3f4e] hover:text-[#d4d4d8]'
                  }`}
                >
                  N={preset}
                </button>
              ))}
            </div>
            <label className="inline-flex cursor-pointer items-center gap-1.5 text-[#8f9ba8]">
              <input
                type="checkbox"
                checked={showLi}
                onChange={(e) => setShowLi(e.target.checked)}
                className="accent-[#e4e4e7]"
              />
              顯示虛線 Li(x)
            </label>
          </div>
        </div>

        {/* Live Error Readout */}
        <div className="flex flex-col justify-between rounded-md border border-[#1c1c24] bg-[#08070b] p-4 md:col-span-4">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
            RMS APPROXIMATION ERROR
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-semibold text-[#f2f2f2]">
              {rmseCurrent.toFixed(3)}
            </span>
            <span className="font-mono text-xs text-[#a3e635]">
              {numZeros === 0 ? '基準線' : `誤差縮減 ${improvementPct}%`}
            </span>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-[#8f9ba8]">
            {numZeros === 0
              ? '尚未加入任何零點波：只有平滑單調的黎曼基準函數 R(x)。'
              : numZeros < 10
                ? '低頻零點已開始雕出質數團塊，但階梯邊緣仍偏圓滑。'
                : '高頻零點疊加後，平滑波在質數位置（2, 3, 5, 7, 11...）精準共振成垂直階躍！'}
          </p>
        </div>
      </div>

      {/* Canvas */}
      <div className="mt-4 overflow-hidden rounded-md border border-[#1c1c24]">
        <canvas ref={canvasRef} className="block h-[245px] w-full sm:h-[310px]" />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-5 text-[11px] text-[#8f9ba8]">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-4 bg-[#f2f2f2]" />
          顯式公式波疊加 π_N(x)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-4 bg-[#8f9ba8]" />
          真實質數階梯 π(x)
        </span>
        {showLi && (
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-4 border-b border-dashed border-[#71717a]" />
            對數積分 Li(x)
          </span>
        )}
      </div>
    </div>
  );
}
