import { downloadCsv, downloadPdf } from "@/lib/eproyek/format";
import { useEproyek } from "@/lib/eproyek/store";
import { useUi } from "@/lib/eproyek/ui-store";
import { useGo } from "./ui";

export function useExports() {
  const drive = useEproyek((s) => s.drive);
  const push = useEproyek((s) => s.pushDrive);
  const toast = useUi((s) => s.toast);
  const go = useGo();
  return {
    pdf(filename: string, title: string, lines: string[]) {
      downloadPdf(filename, title, lines);
      toast("PDF diunduh");
    },
    drive(feature: string, filename: string, rows: (string | number)[][]) {
      if (!drive.connected) {
        toast("Hubungkan Google Drive terlebih dahulu");
        go("/drive-oauth");
        return;
      }
      const csvName = filename.replace(/\.xlsx$/i, ".csv");
      downloadCsv(csvName, rows);
      push({ type: "export", file: filename, feature, status: "Berhasil" });
      toast("Diekspor ke Google Drive");
    },
  };
}
