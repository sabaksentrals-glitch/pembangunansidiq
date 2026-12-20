import {
  alive,
  doneProjects,
  projectName,
  projectSaldo,
  runningProjects,
  spendOf,
  sumTx,
  userName,
  verifyCount,
  walletAlive,
  walletTx,
} from "./calc";
import { rp } from "./format";
import type { Data } from "./types";

function findProject(d: Data, q: string) {
  return alive(d.projects).find((p) => q.includes(p.name.toLowerCase()));
}
function findWallet(d: Data, q: string) {
  return walletAlive(d).find((w) => q.includes(w.name.toLowerCase()));
}

export function answerQuestion(d: Data, raw: string): string {
  const q = raw.toLowerCase().trim();
  const running = runningProjects(d);
  const done = doneProjects(d);
  const project = findProject(d, q);
  const wallet = findWallet(d, q);

  if (project && (q.includes("saldo") || q.includes("budget") || q.includes("pengeluaran") || q.includes("biaya"))) {
    const spend = spendOf(d, project.id);
    const saldo = project.budget - spend.total;
    return [
      `${project.name} (${project.status === "running" ? "berjalan" : "selesai"}).`,
      `Budget ${rp(project.budget)}.`,
      `Pengeluaran ${rp(spend.total)}: barang ${rp(spend.barang)}, gaji ${rp(spend.pengeluaran)}, absensi ${rp(spend.absensi)}, biaya lain ${rp(spend.biaya)}, overtime ${rp(spend.overtime)}.`,
      `Saldo ${rp(saldo)}.`,
      `Penanggung jawab ${userName(d, project.picUserId)}.`,
    ].join(" ");
  }

  if (wallet && (q.includes("untung") || q.includes("laba") || q.includes("saldo") || q.includes("masuk") || q.includes("keluar") || q.includes("dompet") || q.includes("wallet"))) {
    const sum = sumTx(walletTx(d, wallet.id));
    return `${wallet.name}: pemasukan ${rp(sum.pemasukan)}, pengeluaran ${rp(sum.pengeluaran)}, keuntungan ${rp(sum.keuntungan)}. Penanggung jawab ${userName(d, wallet.picUserId)}.`;
  }

  if (project) {
    const saldo = projectSaldo(d, project.id);
    return `${project.name} budget ${rp(project.budget)}, saldo ${rp(saldo)}, status ${project.status === "running" ? "berlangsung" : "selesai"}, PIC ${userName(d, project.picUserId)}.`;
  }

  if (q.includes("project selesai") || q.includes("proyek selesai")) {
    if (!done.length) return "Belum ada project selesai.";
    return `Project selesai (${done.length}): ${done.map((p) => p.name).join(", ")}.`;
  }

  if (q.includes("project") || q.includes("proyek")) {
    const totalBudget = running.reduce((s, p) => s + p.budget, 0);
    return `Project berjalan ${running.length} dengan total budget ${rp(totalBudget)}: ${running.map((p) => `${p.name} (${rp(p.budget)})`).join("; ")}. Project selesai ${done.length}.`;
  }

  if (q.includes("dompet") || q.includes("wallet") || q.includes("keuntungan")) {
    const rows = walletAlive(d).map((w) => ({ w, ...sumTx(walletTx(d, w.id)) }));
    const all = rows.reduce((a, r) => ({ pemasukan: a.pemasukan + r.pemasukan, pengeluaran: a.pengeluaran + r.pengeluaran, keuntungan: a.keuntungan + r.keuntungan }), { pemasukan: 0, pengeluaran: 0, keuntungan: 0 });
    const top = [...rows].sort((a, b) => b.keuntungan - a.keuntungan)[0];
    return `Total ${rows.length} dompet. Pemasukan ${rp(all.pemasukan)}, pengeluaran ${rp(all.pengeluaran)}, keuntungan ${rp(all.keuntungan)}. Keuntungan tertinggi: ${top ? `${top.w.name} ${rp(top.keuntungan)}` : "-"}.`;
  }

  if (q.includes("gaji") || q.includes("hutang")) {
    const rows = alive(d.payrolls);
    const gaji = rows.filter((r) => r.kind === "Gaji").reduce((s, r) => s + r.amount, 0);
    const hutang = rows.filter((r) => r.kind === "Hutang").reduce((s, r) => s + r.amount, 0);
    return `Total gaji tercatat ${rp(gaji)} dan hutang ${rp(hutang)} dari ${rows.length} transaksi di semua project. Selisih ${rp(gaji - hutang)}.`;
  }

  if (q.includes("barang") || q.includes("harga")) {
    const goods = alive(d.goods);
    const avg = goods.length ? goods.reduce((s, g) => s + g.buyPrice, 0) / goods.length : 0;
    return `Ada ${goods.length} barang di ${alive(d.shops).length} toko. Rata-rata harga beli ${rp(avg)}. Contoh: ${goods.slice(0, 3).map((g) => `${g.name} ${rp(g.buyPrice)}`).join(", ")}.`;
  }

  if (q.includes("toko")) {
    const shops = alive(d.shops);
    return `Data toko ${shops.length}: ${shops.slice(0, 8).map((s) => s.name).join(", ")}.`;
  }

  if (q.includes("karyawan") || q.includes("anggota") || q.includes("tukang")) {
    return `Anggota aktif ${alive(d.members).length}. Penugasan karyawan di project ${alive(d.assignments).length}.`;
  }

  if (q.includes("verifikasi")) {
    const v = verifyCount(d);
    return `Antrian verifikasi ${v.total}: karyawan ${v.karyawan}, barang ${v.barang}, gaji ${v.gaji}, nota ${v.nota}, absensi ${v.absensi}.`;
  }

  if (q.includes("hapus") || q.includes("dihapus")) {
    return d.tombstones.length
      ? `Ada ${d.tombstones.length} data terhapus. Terbaru: ${d.tombstones.slice(0, 3).map((t) => `${t.entity} ${t.label}`).join("; ")}.`
      : "Belum ada data yang dihapus.";
  }

  if (q.includes("inventaris")) {
    return `Inventaris aktif ${alive(d.inventories).length} baris dari semua project.`;
  }

  const v = verifyCount(d);
  const wallets = walletAlive(d);
  const sum = wallets.reduce(
    (a, w) => {
      const s = sumTx(walletTx(d, w.id));
      return { pemasukan: a.pemasukan + s.pemasukan, pengeluaran: a.pengeluaran + s.pengeluaran, keuntungan: a.keuntungan + s.keuntungan };
    },
    { pemasukan: 0, pengeluaran: 0, keuntungan: 0 },
  );
  return `Ringkasan eProyek: ${running.length} project berjalan, ${done.length} selesai, verifikasi ${v.total}. Dompet ${wallets.length} dengan keuntungan ${rp(sum.keuntungan)} (masuk ${rp(sum.pemasukan)}, keluar ${rp(sum.pengeluaran)}). Tanya nama project atau dompet untuk saldo rincinya.`;
}
