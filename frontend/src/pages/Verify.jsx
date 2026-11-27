// Public verification: anyone can check the real owner and full history of a
// plot, and whether a document is original. No wallet needed.
import React, { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { CITIES, CONTRACT_ADDRESS, explorerAddress } from "../blockchain/config";
import { fetchHistory, findTokenByPlot, formatAvax, formatDate, readableError } from "../blockchain/contract";
import { loadPropertyView } from "../services/propertyView";
import OwnershipHistory from "../components/Milkiyat/OwnershipHistory";
import DocumentCheck from "../components/Milkiyat/DocumentCheck";
import { ChainNotice, Loading } from "../components/Milkiyat/Notices";
import "../components/Milkiyat/milkiyat.css";

const Verify = () => {
  const [params, setParams] = useSearchParams();
  const [city, setCity] = useState("Lahore");
  const [plotId, setPlotId] = useState("");
  const [state, setState] = useState({ status: "idle" });

  const showToken = useCallback(async (tokenId) => {
    setState({ status: "loading" });
    try {
      const [property, history] = await Promise.all([loadPropertyView(tokenId), fetchHistory(tokenId)]);
      setState({ status: "found", property, history });
    } catch (err) {
      setState({ status: "error", message: readableError(err) });
    }
  }, []);

  // /verify?id=3 (used by the QR code on the certificate)
  useEffect(() => {
    const id = Number(params.get("id"));
    if (id > 0) showToken(id);
  }, [params, showToken]);

  const onSearch = async (e) => {
    e.preventDefault();
    setState({ status: "loading" });
    try {
      const tokenId = await findTokenByPlot(city, plotId);
      if (!tokenId) {
        setState({ status: "notfound" });
        return;
      }
      setParams({ id: String(tokenId) });
    } catch (err) {
      setState({ status: "error", message: readableError(err) });
    }
  };

  const { property, history } = state;

  return (
    <div className="mk-page">
      <h1 className="mk-page-title">Verify a Property</h1>
      <p className="mk-page-sub">
        Before you buy, check who really owns the plot. This reads straight from the Avalanche blockchain, so nobody
        can fake it. No wallet or login needed.
      </p>
      <ChainNotice />

      <form className="mk-card" onSubmit={onSearch} style={{ marginBottom: 26 }}>
        <div className="mk-form-grid" style={{ gridTemplateColumns: "1fr 2fr auto", alignItems: "end" }}>
          <div className="mk-field">
            <label>City</label>
            <select value={city} onChange={(e) => setCity(e.target.value)}>
              {CITIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="mk-field">
            <label>Plot / Khasra number</label>
            <input value={plotId} onChange={(e) => setPlotId(e.target.value)} placeholder="e.g. DHA-P6-H-123" required />
          </div>
          <button className="mk-btn mk-btn-primary" style={{ height: 44 }}>
            <i className="ri-search-line" /> Verify
          </button>
        </div>
      </form>

      {state.status === "loading" && <Loading />}
      {state.status === "notfound" && (
        <div className="mk-result mk-result-bad">
          <i className="ri-error-warning-fill" />
          <div>
            <strong>Not registered on Milkiyat.</strong> No title deed exists on the blockchain for this plot. Be
            careful: anyone selling it cannot prove ownership.
          </div>
        </div>
      )}
      {state.status === "error" && <div className="mk-result mk-result-bad">{state.message}</div>}

      {state.status === "found" && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mk-result mk-result-ok" style={{ marginBottom: 22 }}>
            <i className="ri-shield-check-fill" />
            <div>
              <strong>Verified on Avalanche.</strong> Deed #{property.tokenId} · Plot {property.plotId},{" "}
              {property.city}
            </div>
          </div>

          <div className="mk-two-col">
            <div className="mk-card">
              <h4>Ownership record</h4>
              <dl className="mk-kv" style={{ marginTop: 14 }}>
                <dt>Current owner</dt>
                <dd className="mk-mono">{property.owner}</dd>
                <dt>Location</dt>
                <dd>
                  {property.location}, {property.city}
                </dd>
                <dt>Area</dt>
                <dd>{property.areaSqft.toLocaleString()} sq ft</dd>
                <dt>Registered</dt>
                <dd>{formatDate(property.registeredAt)}</dd>
                <dt>Status</dt>
                <dd>
                  {property.forSale ? (
                    <span className="mk-badge mk-badge-sale">For sale · {formatAvax(property.priceWei)} AVAX</span>
                  ) : (
                    "Not for sale"
                  )}
                </dd>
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
              <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
                <Link className="mk-btn mk-btn-primary" to={`/asset/${property.tokenId}`}>
                  Property page
                </Link>
                <Link className="mk-btn mk-btn-ghost" to={`/certificate/${property.tokenId}`}>
                  <i className="ri-award-line" /> Certificate
                </Link>
              </div>
            </div>

            <div>
              <div className="mk-card" style={{ marginBottom: 22 }}>
                <h4>Chain of title</h4>
                <p className="mk-muted">Every owner since registration. Records can be added but never edited.</p>
                <OwnershipHistory history={history} />
              </div>
              <div className="mk-card">
                <h4>Check a document</h4>
                <p className="mk-muted">Is the registry paper you were shown real?</p>
                <DocumentCheck tokenId={property.tokenId} />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Verify;
