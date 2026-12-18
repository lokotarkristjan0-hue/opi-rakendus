// Telefonis (Android/iPhone): teeb HTML-ist PDF-faili ja avab jagamise akna,
// kust saab faili salvestada või saata.
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";

export async function downloadPdf(html: string, _fileName: string) {
  const { uri } = await Print.printToFileAsync({ html });
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uri, { mimeType: "application/pdf", UTI: "com.adobe.pdf" });
  } else {
    await Print.printAsync({ uri });
  }
}
