/**
 * Pure numerical engine for the Riemann Explicit Formula & Prime Staircase Simulator.
 * Uses the first 50 high-precision imaginary parts gamma_k of nontrivial zeros rho_k = 1/2 + i*gamma_k.
 */

export const RIEMANN_ZEROS_50: number[] = [
  14.134725, 21.02204, 25.010858, 30.424876, 32.935062,
  37.586178, 40.918719, 43.327073, 48.005151, 49.773832,
  52.970321, 56.446248, 59.347044, 60.831779, 65.112544,
  67.079811, 69.546402, 72.067158, 75.704691, 77.14484,
  79.337375, 82.910381, 84.735493, 87.425275, 88.809111,
  92.491899, 94.651344, 95.870634, 98.831194, 101.317851,
  103.725538, 105.446623, 107.168611, 111.029536, 111.874659,
  114.320221, 116.22668, 118.790783, 121.370125, 122.946829,
  124.256819, 127.516684, 129.578704, 131.087689, 133.497737,
  134.75651, 138.116042, 139.736209, 141.123707, 143.111846,
];

const PRIMES_UP_TO_100 = [
  2, 3, 5, 7, 11, 13, 17, 19, 23, 29,
  31, 37, 41, 43, 47, 53, 59, 61, 67, 71,
  73, 79, 83, 89, 97,
];

const MOBIUS_TABLE: Record<number, number> = {
  1: 1,
  2: -1,
  3: -1,
  4: 0,
  5: -1,
  6: 1,
  7: -1,
  8: 0,
  9: 0,
  10: 1,
};

/** Exact prime-counting function pi(x) for x <= 100 */
export function piExact(x: number): number {
  let count = 0;
  for (const p of PRIMES_UP_TO_100) {
    if (p <= x) count += 1;
    else break;
  }
  return count;
}

/** Exact Riemann prime-power counting function J(x) = sum_{k>=1} (1/k) pi(x^(1/k)) */
export function jExact(x: number): number {
  if (x < 2) return 0;
  let total = 0;
  for (let k = 1; k <= 8; k += 1) {
    const root = Math.pow(x, 1 / k);
    if (root < 2) break;
    total += piExact(root) / k;
  }
  return total;
}

/**
 * Logarithmic integral li(x) = PV integral_0^x dt / ln(t) = gamma + ln(ln x) + sum_{n>=1} (ln x)^n / (n * n!)
 * Using Ramanujan/standard series accurate to ~1e-10 for x in [1.5, 100].
 */
const EULER_GAMMA = 0.5772156649015329;

export function liFull(x: number): number {
  if (x <= 1.0001) return 0;
  const u = Math.log(x);
  let sum = EULER_GAMMA + Math.log(u);
  let term = u;
  for (let n = 1; n <= 32; n += 1) {
    sum += term / n;
    term = (term * u) / (n + 1);
    if (Math.abs(term / n) < 1e-12) break;
  }
  return sum;
}

/** Offset logarithmic integral Li(x) = integral_2^x dt / ln(t) */
const LI_2 = liFull(2);
export function LiOffset(x: number): number {
  if (x <= 2) return 0;
  return liFull(x) - LI_2;
}

/**
 * Computes 2 * Re(Ei((1/2 + i*gamma) * ln(x))) using high-precision complex asymptotic series:
 * Ei(z) ~ (e^z / z) * (1 + 1/z + 2/z^2 + 6/z^3)
 * For gamma >= 14.13 and x >= 1.5, |z| is large and accuracy is within ~1e-3.
 */
function twoReEiHalf(gamma: number, lnX: number): number {
  const zr = 0.5 * lnX;
  const zi = gamma * lnX;
  const mag2 = zr * zr + zi * zi;
  if (mag2 < 1e-6) return 0;

  // Compute 1/z = (zr - i*zi) / mag2
  const invR = zr / mag2;
  const invI = -zi / mag2;

  // S = 1 + 1/z + 2/z^2 + 6/z^3
  const inv2R = invR * invR - invI * invI;
  const inv2I = 2 * invR * invI;

  const inv3R = inv2R * invR - inv2I * invI;
  const inv3I = inv2R * invI + inv2I * invR;

  const sr = 1 + invR + 2 * inv2R + 6 * inv3R;
  const si = invI + 2 * inv2I + 6 * inv3I;

  // W = (1/z) * S
  const wr = invR * sr - invI * si;
  const wi = invR * si + invI * sr;

  // e^z = sqrt(x) * (cos(zi) + i*sin(zi))
  const sqrtX = Math.exp(zr);
  const cosVal = Math.cos(zi);
  const sinVal = Math.sin(zi);

  // Re(e^z * W) = sqrtX * (cosVal * wr - sinVal * wi)
  return 2 * sqrtX * (cosVal * wr - sinVal * wi);
}

/**
 * Riemann's Explicit Formula approximation J_N(x) using N pairs of nontrivial zeros:
 * J_N(x) = li(x) - sum_{k=1}^{N} 2 Re(Ei(rho_k ln x)) - ln(2) + integral_x^inf dt/(t(t^2-1)ln t)
 */
export function riemannJApprox(x: number, numZeros: number): number {
  if (x <= 1.2) return 0;
  const lnX = Math.log(x);
  const n = Math.max(0, Math.min(numZeros, RIEMANN_ZEROS_50.length));

  let waveSum = 0;
  for (let i = 0; i < n; i += 1) {
    waveSum += twoReEiHalf(RIEMANN_ZEROS_50[i], lnX);
  }

  // Smooth tail integral_x^inf dt / (t(t^2-1) ln t), well-approximated by 1 / (2 x^2 ln x) for x >= 2
  const tail = x >= 1.5 ? 1 / (2 * x * x * Math.max(0.3, lnX)) : 0;
  return liFull(x) - waveSum - Math.LN2 + tail;
}

/**
 * Möbius-inverted Riemann prime-counting approximation pi_N(x) = sum_{k=1}^{6} (mu(k)/k) J_N(x^(1/k))
 */
export function riemannPiApprox(x: number, numZeros: number): number {
  if (x <= 1.2) return 0;
  let total = 0;
  for (let k = 1; k <= 6; k += 1) {
    const mu = MOBIUS_TABLE[k] ?? 0;
    if (mu === 0) continue;
    const root = Math.pow(x, 1 / k);
    if (root <= 1.25) break;
    total += (mu / k) * riemannJApprox(root, numZeros);
  }
  return total;
}

/** Smooth baseline R(x) = pi_0(x) (Riemann's R-function, zero oscillatory waves) */
export function riemannRFunction(x: number): number {
  return riemannPiApprox(x, 0);
}

/** Compute Root-Mean-Square error of riemannPiApprox(x, numZeros) against exact pi(x) on [2.2, maxX] */
export function computePrimeApproxRMSE(maxX: number, numZeros: number): number {
  const steps = 160;
  const start = 2.2;
  let sqSum = 0;
  for (let i = 0; i <= steps; i += 1) {
    const x = start + ((maxX - start) * i) / steps;
    const diff = riemannPiApprox(x, numZeros) - piExact(x);
    sqSum += diff * diff;
  }
  return Math.sqrt(sqSum / (steps + 1));
}
