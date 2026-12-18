// Veebis: avab brauseri printimisakna. Seal vali „Salvesta PDF-ina" (Save as PDF).
export async function downloadPdf(html: string, fileName: string) {
  const frame = document.createElement("iframe");
  frame.style.position = "fixed";
  frame.style.right = "0";
  frame.style.bottom = "0";
  frame.style.width = "0";
  frame.style.height = "0";
  frame.style.border = "0";
  document.body.appendChild(frame);

  const doc = frame.contentDocument;
  const win = frame.contentWindow;
  if (!doc || !win) {
    frame.remove();
    throw new Error("print");
  }
  doc.open();
  doc.write(html);
  doc.close();
  // Faili vaikimisi nimi tuleb lehe pealkirjast.
  const oldTitle = document.title;
  document.title = fileName;
  doc.title = fileName;

  await new Promise((r) => setTimeout(r, 100));
  win.focus();
  win.print();

  // Pärast printimisakna sulgemist korista ära.
  setTimeout(() => {
    document.title = oldTitle;
    frame.remove();
  }, 1000);
}
