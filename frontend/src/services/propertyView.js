import img2 from "../assets/images/home2.jpeg";
import img3 from "../assets/images/home3.jpeg";
import img4 from "../assets/images/home4.jpeg";
import img5 from "../assets/images/home5.jpeg";
import img6 from "../assets/images/home6.jpeg";
import img7 from "../assets/images/home7.jpeg";
import img8 from "../assets/images/home8.jpeg";
import { fetchProperty } from "../blockchain/contract";
import { getOffchainProperty } from "./store";

const PLACEHOLDERS = [img2, img3, img4, img5, img6, img7, img8];
export const placeholderImage = (tokenId) => PLACEHOLDERS[(Number(tokenId) || 0) % PLACEHOLDERS.length];

/** On-chain record + off-chain extras (photo, title) for one property. */
export async function loadPropertyView(tokenId) {
  const [chain, extra] = await Promise.all([fetchProperty(tokenId), getOffchainProperty(tokenId)]);
  return {
    ...chain,
    title: extra?.title || `${chain.location || "Plot"} · ${chain.plotId}`,
    description: extra?.description || "",
    propertyType: extra?.propertyType || "",
    ownerName: extra?.ownerName || "",
    image: extra?.photoUrl || placeholderImage(tokenId),
    deedUrl: extra?.deedUrl || "",
  };
}

export const loadPropertyViews = (ids) => Promise.all(ids.map((id) => loadPropertyView(id)));
