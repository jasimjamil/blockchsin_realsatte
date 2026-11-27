// Builds a small one-page sample deed PDF in the browser, so anyone can try
// Milkiyat without having a real registry document. Clearly marked SAMPLE.

const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

function buildPdf(lines) {
  // lines: [{ text, size, y, bold, color }]
  let content = "";
  for (const l of lines) {
    const [r, g, b] = l.color || [0, 0, 0];
    content += `BT /${l.bold ? "F2" : "F1"} ${l.size} Tf ${r} ${g} ${b} rg ${l.x || 60} ${l.y} Td (${esc(l.text)}) Tj ET\n`;
  }
  content += "0.54 0.43 0.23 RG 2 w 30 30 535 782 re S\n";

  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    `<< /Length ${content.length} >>\nstream\n${content}endstream`,
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [];
  objects.forEach((obj, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.forEach((o) => (pdf += `${String(o).padStart(10, "0")} 00000 n \n`));
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return new Blob([pdf], { type: "application/pdf" });
}

/** A sample sale deed for the given property details. */
export function makeDeedFile(d, { fileName } = {}) {
  const red = [0.75, 0.22, 0.17];
  const purple = [0.32, 0.26, 0.99];
  const grey = [0.4, 0.4, 0.4];
  let y = 790;
  const lines = [
    { text: "SAMPLE DOCUMENT - FOR HACKATHON DEMO ONLY - NOT A LEGAL DOCUMENT", size: 10, y, bold: true, color: red, x: 95 },
    { text: "SALE DEED / REGISTRY", size: 22, y: (y -= 45), bold: true, x: 170 },
    { text: "Milkiyat Demo  |  Avalanche Team1 x GDGoC GIKI", size: 10, y: (y -= 20), color: grey, x: 180 },
  ];
  const section = (title, rows) => {
    lines.push({ text: title, size: 12, y: (y -= 36), bold: true, color: purple });
    for (const [k, v] of rows) {
      y -= 20;
      lines.push({ text: k, size: 11, y, color: grey, x: 70 });
      lines.push({ text: v, size: 11, y, bold: true, x: 220 });
    }
  };
  section("REGISTRY", [
    ["Registry No.:", d.registryNo],
    ["Date:", d.date],
    ["Office:", `Demo Sub-Registrar Office, ${d.city} (fictional)`],
  ]);
  section("PROPERTY DETAILS", [
    ["Plot / Khasra No.:", d.plotId],
    ["Society / Area:", d.location],
    ["City:", d.city],
    ["Property Type:", d.propertyType],
    ["Area:", `${d.areaSqft} sq ft`],
  ]);
  section("OWNER", [
    ["Name:", d.ownerName],
    ["CNIC:", "00000-0000000-0 (dummy)"],
    ["Wallet:", d.ownerWallet],
  ]);
  section("WITNESSES", [
    ["1.", "Demo Witness One"],
    ["2.", "Demo Witness Two"],
  ]);
  lines.push({ text: "All names, numbers and CNICs are fictional. Created to test the Milkiyat MVP.", size: 9, y: 60, color: grey, x: 110 });

  const blob = buildPdf(lines);
  return new File([blob], fileName || `deed-${d.plotId}.pdf`, { type: "application/pdf" });
}

/** Same deed with the owner's name changed: a forged copy for the Verify demo. */
export const makeTamperedDeedFile = (d) =>
  makeDeedFile({ ...d, ownerName: "Bilal Fraud" }, { fileName: `deed-${d.plotId}-FAKE.pdf` });

export const downloadFile = (file) => {
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
