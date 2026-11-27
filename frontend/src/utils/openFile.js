/** Opens a file URL in a new tab. Data URLs are converted to blob URLs (browsers block opening data URLs). */
export async function openFile(url) {
  if (!url) return;
  if (url.startsWith("data:")) {
    const blob = await (await fetch(url)).blob();
    window.open(URL.createObjectURL(blob), "_blank", "noopener");
  } else {
    window.open(url, "_blank", "noopener");
  }
}
