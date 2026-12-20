import { g as useEproyek, h as useUi, p as useGo, v as downloadCsv, y as downloadPdf } from "./router-CkP9cQDb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/export-actions-DFwVNRCh.js
function useExports() {
	const drive = useEproyek((s) => s.drive);
	const push = useEproyek((s) => s.pushDrive);
	const toast = useUi((s) => s.toast);
	const go = useGo();
	return {
		pdf(filename, title, lines) {
			downloadPdf(filename, title, lines);
			toast("PDF diunduh");
		},
		drive(feature, filename, rows) {
			if (!drive.connected) {
				toast("Hubungkan Google Drive terlebih dahulu");
				go("/drive-oauth");
				return;
			}
			const csvName = filename.replace(/\.xlsx$/i, ".csv");
			downloadCsv(csvName, rows);
			push({
				type: "export",
				file: filename,
				feature,
				status: "Berhasil"
			});
			toast("Diekspor ke Google Drive");
		}
	};
}
//#endregion
export { useExports as t };
