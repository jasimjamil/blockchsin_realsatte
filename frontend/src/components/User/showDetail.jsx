// Property page: on-chain record, chain of title, and sale actions (escrow).
import React, { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { isAddress, parseEther } from "ethers";
import { useWallet } from "../../context/WalletContext";
import { useTx } from "../../context/TxContext";
import { CITY_COORDS, CONTRACT_ADDRESS, explorerAddress, explorerTx } from "../../blockchain/config";
import { fetchHistory, formatAvax, formatDate, getWriteContract, readableError } from "../../blockchain/contract";
import { loadPropertyView } from "../../services/propertyView";
import OwnershipHistory from "../Milkiyat/OwnershipHistory";
import { ChainNotice, Loading } from "../Milkiyat/Notices";
import "../Milkiyat/milkiyat.css";

const ShowDetails = () => {
  const { id } = useParams();
  const wallet = useWallet();
  const runTx = useTx();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [price, setPrice] = useState("");
  const [busy, setBusy] = useState(false);
  const [lastTx, setLastTx] = useState("");
  const [newOwner, setNewOwner] = useState("");
  const [reason, setReason] = useState("Inheritance (wirasat)");

  const load = useCallback(async () => {
    try {
      const [property, history] = await Promise.all([loadPropertyView(id), fetchHistory(id)]);
      setData({ property, history });
    } catch (err) {
      setError(readableError(err));
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const send = async (title, success, makeTx) => {
    setBusy(true);
    try {
      const receipt = await runTx({
        title,
        success,
        send: async () => makeTx(getWriteContract(await wallet.getSigner())),
      });
      if (receipt) {
        setLastTx(receipt.hash);
        await load();
      }
    } finally {
      setBusy(false);
    }
  };

  if (error) {
    return (
      <div className="mk-page">
        <ChainNotice />
        <div className="mk-result mk-result-bad">Property #{id}: {error}</div>
      </div>
    );
  }
  if (!data) {
    return (
      <div className="mk-page">
        <Loading />
      </div>
    );
  }

  const { property, history } = data;
  const isOwner = wallet.account && wallet.account.toLowerCase() === property.owner.toLowerCase();
  const coords = CITY_COORDS[property.city] || CITY_COORDS.Lahore;

  return (
    <div className="mk-page">
      <ChainNotice />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="mk-page-title">{property.title}</h1>
        <p className="mk-page-sub">
          <i className="ri-map-pin-line" /> {property.location}, {property.city} · Deed #{property.tokenId}{" "}
          <span className="mk-badge mk-badge-verified">
            <i className="ri-shield-check-line" /> Recorded on Avalanche
          </span>
        </p>

        <div className="mk-two-col">
          <div>
            <img
              src={property.image}
              alt={property.title}
              style={{ width: "100%", height: 340, objectFit: "cover", borderRadius: 16, marginBottom: 22 }}
            />
            <div className="mk-card" style={{ marginBottom: 22 }}>
              <h4>Property record</h4>
              <dl className="mk-kv" style={{ marginTop: 14 }}>
                <dt>Plot no.</dt>
                <dd>
                  <strong>{property.plotId}</strong>
                </dd>
                <dt>Area</dt>
                <dd>{property.areaSqft.toLocaleString()} sq ft</dd>
                {property.propertyType && (
                  <>
                    <dt>Type</dt>
                    <dd>{property.propertyType}</dd>
                  </>
                )}
                {property.description && (
                  <>
                    <dt>Description</dt>
                    <dd>{property.description}</dd>
                  </>
                )}
                <dt>Owner wallet</dt>
                <dd className="mk-mono">
                  {property.owner} {isOwner && <span className="mk-badge mk-badge-approved">You</span>}
                </dd>
                <dt>Registered</dt>
                <dd>{formatDate(property.registeredAt)}</dd>
                <dt>Deed hash</dt>
                <dd className="mk-mono">{property.docHash}</dd>
                <dt>Smart contract</dt>
                <dd className="mk-mono">
                  {explorerAddress(CONTRACT_ADDRESS) ? (
                    <a href={explorerAddress(CONTRACT_ADDRESS)} target="_blank" rel="noreferrer">
                      {CONTRACT_ADDRESS}
                    </a>
                  ) : (
                    CONTRACT_ADDRESS
                  )}
                </dd>
              </dl>
            </div>
            <div className="mk-card" style={{ padding: 0, overflow: "hidden" }}>
              <MapContainer center={coords} zoom={11} style={{ height: 260 }} scrollWheelZoom={false}>
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="© OpenStreetMap" />
                <CircleMarker center={coords} radius={14} pathOptions={{ color: "#e84142" }}>
                  <Popup>
                    {property.location}, {property.city}
                  </Popup>
                </CircleMarker>
              </MapContainer>
            </div>
          </div>

          <div>
            <div className="mk-card" style={{ marginBottom: 22 }}>
              <span className="mk-label">{property.forSale ? "Sale price" : "Status"}</span>
              <h2 style={{ margin: "4px 0 16px" }}>
                {property.forSale ? `${formatAvax(property.priceWei)} AVAX` : "Not for sale"}
              </h2>

              {isOwner && !property.forSale && (
                <div className="mk-field">
                  <label>List for sale (price in AVAX)</label>
                  <div style={{ display: "flex", gap: 10 }}>
                    <input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0.5" />
                    <button
                      className="mk-btn mk-btn-primary"
                      disabled={busy || !(Number(price) > 0)}
                      onClick={() =>
                        send("Listing property for sale", `Listed for sale at ${price} AVAX`, (c) =>
                          c.listForSale(property.tokenId, parseEther(price))
                        )
                      }
                    >
                      List
                    </button>
                  </div>
                </div>
              )}
              {isOwner && property.forSale && (
                <button
                  className="mk-btn mk-btn-ghost mk-btn-block"
                  disabled={busy}
                  onClick={() => send("Cancelling the listing", "Listing cancelled", (c) => c.cancelListing(property.tokenId))}
                >
                  Cancel listing
                </button>
              )}
              {!isOwner && property.forSale && (
                wallet.account ? (
                  <button
                    className="mk-btn mk-btn-success mk-btn-block"
                    disabled={busy}
                    onClick={() =>
                      send(
                        "Buying with escrow",
                        "Purchase complete. You are now the owner! Payment went to the seller in the same transaction.",
                        (c) => c.buy(property.tokenId, { value: property.priceWei })
                      )
                    }
                  >
                    <i className="ri-shopping-bag-3-line" /> {busy ? "Processing…" : `Buy for ${formatAvax(property.priceWei)} AVAX`}
                  </button>
                ) : (
                  <button className="mk-btn mk-btn-primary mk-btn-block" onClick={wallet.connect}>
                    Connect wallet to buy
                  </button>
                )
              )}
              {!isOwner && !property.forSale && (
                <p className="mk-muted">The owner has not listed this property for sale.</p>
              )}
              <p className="mk-hint" style={{ marginTop: 12 }}>
                <i className="ri-lock-2-line" /> Escrow by smart contract: payment and ownership transfer happen in one
                transaction. Nobody can take the money without handing over the deed.
              </p>
              {explorerTx(lastTx) && (
                <a href={explorerTx(lastTx)} target="_blank" rel="noreferrer">
                  View last transaction on the explorer
                </a>
              )}
            </div>

            <div className="mk-card" style={{ marginBottom: 22 }}>
              <h4>Chain of title</h4>
              <OwnershipHistory history={history} />
            </div>

            {wallet.isRegistrar && (
              <div className="mk-card" style={{ marginBottom: 22, borderColor: "rgba(31,169,113,0.5)" }}>
                <h5>
                  <i className="ri-government-line" /> Registrar: transfer ownership
                </h5>
                <p className="mk-muted">
                  For inheritance, court orders or gifts. The transfer is added to the history; nothing old is erased.
                </p>
                <div className="mk-field" style={{ marginBottom: 10 }}>
                  <label>New owner wallet</label>
                  <input value={newOwner} onChange={(e) => setNewOwner(e.target.value.trim())} placeholder="0x…" />
                </div>
                <div className="mk-field" style={{ marginBottom: 14 }}>
                  <label>Reason</label>
                  <select value={reason} onChange={(e) => setReason(e.target.value)}>
                    <option>Inheritance (wirasat)</option>
                    <option>Court order</option>
                    <option>Gift (hiba)</option>
                    <option>Record correction</option>
                  </select>
                </div>
                <button
                  className="mk-btn mk-btn-success mk-btn-block"
                  disabled={busy || !isAddress(newOwner)}
                  onClick={() =>
                    send("Registrar transfer", `Ownership transferred by registrar (${reason}).`, (c) =>
                      c.registrarTransfer(property.tokenId, newOwner, reason)
                    )
                  }
                >
                  Transfer ownership
                </button>
                {newOwner && !isAddress(newOwner) && <div className="mk-hint">Enter a valid wallet address.</div>}
              </div>
            )}

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link className="mk-btn mk-btn-primary" to={`/certificate/${property.tokenId}`}>
                <i className="ri-award-line" /> Ownership certificate
              </Link>
              <Link className="mk-btn mk-btn-ghost" to={`/verify?id=${property.tokenId}`}>
                <i className="ri-shield-check-line" /> Verify / check a document
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ShowDetails;
