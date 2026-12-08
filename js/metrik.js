/* Rumus evaluasi kualitas data (Materi 13-14). Semua angka di evaluasi.html berasal dari sini. */
const M = (() => {
  const RAD = Math.PI / 180, R = 6371000;

  /* Selisih acuan - uji dalam meter (bidang datar lokal) */
  const selisih = (acuan, uji) => {
    const phi = (acuan.lat + uji.lat) / 2 * RAD;
    const dx = (acuan.lng - uji.lng) * RAD * R * Math.cos(phi);
    const dy = (acuan.lat - uji.lat) * RAD * R;
    return { dx, dy, d: Math.hypot(dx, dy) };
  };

  /* RMSE, CE90, dan komponen bias dari daftar {dx, dy, d} */
  const posisi = e => {
    const n = e.length, rata = f => e.reduce((s, v) => s + f(v), 0) / n;
    const biasX = rata(v => v.dx), biasY = rata(v => v.dy);
    const rmseX = Math.sqrt(rata(v => v.dx ** 2)), rmseY = Math.sqrt(rata(v => v.dy ** 2));
    const rmse2D = Math.hypot(rmseX, rmseY);
    const u = e.map(v => v.d).sort((a, b) => a - b);
    return { n, biasX, biasY, rmseX, rmseY, rmse2D, ce90: 1.5175 * rmse2D,
      median: (u[(n - 1) >> 1] + u[n >> 1]) / 2, maks: u[n - 1] };
  };

  /* Matriks konfusi: baris = acuan, kolom = hasil klasifikasi */
  const klasifikasi = (data, kelas) => {
    const m = kelas.map(a => kelas.map(b => data.filter(x => x.kelasAcuan === a && x.kelasUji === b).length));
    const N = data.length;
    const baris = m.map(r => r.reduce((a, b) => a + b, 0));
    const kolom = kelas.map((_, j) => m.reduce((s, r) => s + r[j], 0));
    const benar = m.reduce((s, r, i) => s + r[i], 0);
    const po = benar / N, pe = baris.reduce((s, v, i) => s + v * kolom[i], 0) / N ** 2;
    const z = 1.96, q = 1 + z * z / N, t = (po + z * z / (2 * N)) / q;
    const w = z * Math.sqrt(po * (1 - po) / N + z * z / (4 * N * N)) / q;
    return { m, N, baris, kolom, benar, po, pe, kappa: (po - pe) / (1 - pe), ci: [t - w, t + w],
      pa: m.map((r, i) => baris[i] ? r[i] / baris[i] : null),
      ua: m.map((r, i) => kolom[i] ? r[i] / kolom[i] : null) };
  };

  /* Toleransi = 0,5 mm x penyebut skala. Skala diambil dari tampilan awal peta (zoom 12, piksel 0,2646 mm). */
  const skalaAwal = 156543.03392 * Math.cos(3.5952 * RAD) / 2 ** 12 / 0.00026458333;
  const toleransi = 0.0005 * skalaAwal;

  const desimal = v => (String(v).split('.')[1] || '').length;

  return { selisih, posisi, klasifikasi, skalaAwal, toleransi, desimal };
})();
