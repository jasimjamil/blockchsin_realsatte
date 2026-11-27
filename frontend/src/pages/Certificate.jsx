// Printable ownership certificate with a QR code that opens the public verify page.
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { CHAIN, CONTRACT_ADDRESS } from "../blockchain/config";
import { formatDate, readableError } from "../blockchain/contract";
import { loadPropertyView } from "../services/propertyView";
import { Loading } from "../components/Milkiyat/Notices";
import "../components/Milkiyat/milkiyat.css";
import "./styles/certificate.css";

const Certificate = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    loadPropertyView(id).then(setProperty).catch((err) => setError(readableError(err)));
  }, [id]);

  const verifyUrl = `${window.location.origin}${window.location.pathname}#/verify?id=${id}`;

  if (error) return <div className="mk-page"><div className="mk-result mk-result-bad">{error}</div></div>;
  if (!property) return <div className="mk-page"><Loading /></div>;

  return (
    <div className="mk-page">
      <div className="cert-actions no-print">
        <Link className="mk-btn mk-btn-ghost" to={`/asset/${id}`}>
          <i className="ri-arrow-left-line" /> Back
        </Link>
        <button className="mk-btn mk-btn-primary" onClick={() => window.print()}>
          <i className="ri-printer-line" /> Print / Save PDF
        </button>
      </div>

      <div className="cert">
        <div className="cert-inner">
          <div className="cert-head">
            <div>
              <div className="cert-brand">MILKIYAT</div>
              <div className="cert-brand-sub">Tamper-proof property registry on Avalanche</div>
            </div>
            <div className="cert-no">Deed No. {String(property.tokenId).padStart(6, "0")}</div>
          </div>

          <h2 className="cert-title">Certificate of Property Ownership</h2>
          <p className="cert-lead">
            This certifies that the property described below is recorded on the Avalanche blockchain as owned by the
            wallet shown. The record cannot be altered or deleted.
          </p>

          <div className="cert-body">
            <dl className="cert-kv">
              <dt>Owner wallet</dt>
              <dd className="mk-mono">{property.owner}</dd>
              {property.ownerName && (
                <>
                  <dt>Owner name</dt>
                  <dd>{property.ownerName}</dd>
                </>
              )}
              <dt>Plot / Khasra no.</dt>
              <dd>{property.plotId}</dd>
              <dt>Location</dt>
              <dd>
                {property.location}, {property.city}
              </dd>
              <dt>Area</dt>
              <dd>{property.areaSqft.toLocaleString()} sq ft</dd>
              <dt>Registered on</dt>
              <dd>{formatDate(property.registeredAt)}</dd>
              <dt>Deed fingerprint</dt>
              <dd className="mk-mono">{property.docHash}</dd>
              <dt>Network</dt>
              <dd>{CHAIN.name}</dd>
              <dt>Contract</dt>
              <dd className="mk-mono">{CONTRACT_ADDRESS}</dd>
            </dl>
            <div className="cert-qr">
              <QRCodeSVG value={verifyUrl} size={150} level="M" includeMargin />
              <div>Scan to verify live</div>
            </div>
          </div>

          <div className="cert-foot">
            Ownership shown is the live on-chain owner at the time of printing. Scan the QR code to see the current
            owner and full history.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certificate;
