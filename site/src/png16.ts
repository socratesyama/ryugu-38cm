// Minimal PNG decoder for 16-bit grayscale (canvas would squash it to 8 bit). Uses DecompressionStream.
export async function decodeGray16(url: string): Promise<{ w: number; h: number; data: Uint16Array }> {
  const buf = new Uint8Array(await (await fetch(url)).arrayBuffer());
  const dv = new DataView(buf.buffer);
  let p = 8, w = 0, h = 0, depth = 0, ctype = 0; const idat: Uint8Array[] = [];
  while (p < buf.length) {
    const len = dv.getUint32(p); const type = String.fromCharCode(buf[p + 4], buf[p + 5], buf[p + 6], buf[p + 7]);
    if (type === 'IHDR') { w = dv.getUint32(p + 8); h = dv.getUint32(p + 12); depth = buf[p + 16]; ctype = buf[p + 17]; }
    else if (type === 'IDAT') idat.push(buf.subarray(p + 8, p + 8 + len));
    else if (type === 'IEND') break;
    p += 12 + len;
  }
  if (depth !== 16 || ctype !== 0) throw new Error(`unexpected PNG format depth=${depth} ctype=${ctype}`);
  const comp = new Uint8Array(idat.reduce((s, a) => s + a.length, 0)); let o = 0; for (const a of idat) { comp.set(a, o); o += a.length; }
  const ds = new DecompressionStream('deflate');
  const raw = new Uint8Array(await new Response(new Blob([comp]).stream().pipeThrough(ds)).arrayBuffer());
  const bpp = 2, stride = w * bpp; const out = new Uint8Array(h * stride);
  // フィルタ種別の分岐を画素ループの外に出し、行ごとに専用ループで復元する
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)], dst = y * stride, up = dst - stride, end = dst + stride;
    out.set(raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1)), dst);   // Uint8Array なので加算は自動で mod 256
    if (f === 1) { for (let i = dst + bpp; i < end; i++) out[i] += out[i - bpp]; }
    else if (f === 2) { if (y > 0) for (let i = dst; i < end; i++) out[i] += out[i - stride]; }
    else if (f === 3) { for (let i = dst; i < end; i++) out[i] += ((i - dst >= bpp ? out[i - bpp] : 0) + (y > 0 ? out[up + i - dst] : 0)) >> 1; }
    else if (f === 4) {
      for (let i = dst; i < end; i++) {
        const left = i - dst >= bpp, a = left ? out[i - bpp] : 0, b = y > 0 ? out[i - stride] : 0, c = left && y > 0 ? out[i - stride - bpp] : 0;
        const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c);
        out[i] += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
    }
  }
  const data = new Uint16Array(w * h); for (let i = 0; i < data.length; i++) data[i] = (out[i * 2] << 8) | out[i * 2 + 1];
  return { w, h, data };
}
