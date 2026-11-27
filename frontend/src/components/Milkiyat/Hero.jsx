import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container } from "reactstrap";
import { motion } from "framer-motion";
import { CHAIN, IS_DEPLOYED } from "../../blockchain/config";
import { fetchHistory, getReadContract, shortAddress } from "../../blockchain/contract";
import { loadPropertyView } from "../../services/propertyView";
import "./hero.css";

const SAMPLE = {
  tokenId: 1,
  plotId: "DHA-123",
  location: "DHA Phase 6",
  city: "Lahore",
  areaSqft: 2250,
  owner: "0x7099…79C8",
  registeredAt: null,
  docHash: "0xd8ca29f2…07cd74",
  history: 1,
};

export const AvaxMark = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#e84142" />
    <path d="M15.6 15.9h2.1c.5 0 .7 0 .9-.1.2-.1.3-.3.4-.5v-.9l-3.6-6.3c-.2-.3-.2-.5-.4-.6-.2-.1-.4-.1-.6 0-.2.1-.3.3-.5.6l-.6 1.1v.9l2.3 4c.1.2.1.4.1.6 0 .2-.1.3-.1.5zM10.7 7.6c.2-.3.3-.5.5-.6.2-.1.4-.1.6 0 .2.1.3.3.5.6l.7 1.2v.9l-4 7.1c-.2.4-.3.5-.6.6-.2.1-.4.1-.9.1H5.6c-.5 0-.7 0-.9-.1-.2-.1-.3-.3-.4-.5v-.9l6.4-8.4z" fill="#fff" />
  </svg>
);

/** A live-looking digital title deed, filled with the newest property on the chain. */
const DeedCard = () => {
  const [deed, setDeed] = useState(null);

  useEffect(() => {
    if (!IS_DEPLOYED) return;
    (async () => {
      try {
        const total = Number(await getReadContract().totalProperties());
        if (!total) return;
        const [p, h] = await Promise.all([loadPropertyView(total), fetchHistory(total)]);
        setDeed({ ...p, owner: shortAddress(p.owner), docHash: `${p.docHash.slice(0, 10)}…${p.docHash.slice(-6)}`, history: h.length });
      } catch {
        /* keep the sample */
      }
    })();
  }, []);

  const d = deed || SAMPLE;
  const date = d.registeredAt
    ? new Date(d.registeredAt * 1000).toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" })
    : "Today";

  return (
    <div className="mk-deed-wrap">
      <motion.div
        className="mk-deed"
        initial={{ opacity: 0, y: 30, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="mk-deed-top">
          <div>
            <div className="mk-deed-kicker">DIGITAL TITLE DEED</div>
            <div className="mk-deed-no">No. {String(d.tokenId).padStart(6, "0")}</div>
          </div>
          <span className="mk-deed-verified">
            <i className="ri-shield-check-fill" /> Verified
          </span>
        </div>

        <div className="mk-deed-plot">
          <span>Plot</span>
          <strong>{d.plotId}</strong>
        </div>
        <div className="mk-deed-grid">
          <div>
            <span>Location</span>
            <strong>
              {d.location}, {d.city}
            </strong>
          </div>
          <div>
            <span>Area</span>
            <strong>{Number(d.areaSqft).toLocaleString()} sq ft</strong>
          </div>
          <div>
            <span>Owner wallet</span>
            <strong className="mk-mono">{d.owner}</strong>
          </div>
          <div>
            <span>Registered</span>
            <strong>{date}</strong>
          </div>
        </div>

        <div className="mk-deed-chain">
          <span className="dot done" />
          <span className="line" />
          <span className="dot done" />
          <span className="line" />
          <span className="dot live" />
          <small>
            Chain of title · {d.history} record{d.history === 1 ? "" : "s"}
          </small>
        </div>

        <div className="mk-deed-foot">
          <span className="mk-mono">{d.docHash}</span>
          <span className="mk-deed-net">
            <AvaxMark size={14} /> {CHAIN.chainId === 31337 ? "Local chain" : "Avalanche Fuji"}
          </span>
        </div>
        {deed && <div className="mk-deed-live">● LIVE FROM CHAIN</div>}
      </motion.div>

      <motion.div className="mk-float mk-float-ok" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}>
        <i className="ri-checkbox-circle-fill" /> Original document
      </motion.div>
      <motion.div className="mk-float mk-float-bad" animate={{ y: [0, 8, 0] }} transition={{ duration: 4.5, repeat: Infinity }}>
        <i className="ri-close-circle-fill" /> Forged copy blocked
      </motion.div>
      <motion.div className="mk-float mk-float-esc" animate={{ y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity }}>
        <i className="ri-lock-2-fill" /> Escrow settled in 1 tx
      </motion.div>
    </div>
  );
};

const Hero = () => (
  <section className="mk-hero">
    <Container>
      <div className="mk-hero-grid">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="mk-eyebrow">
            <AvaxMark /> Built on Avalanche · Real-World Assets
          </span>
          <h1 className="mk-hero-title">
            Prove who owns <span>every plot</span> in Pakistan.
          </h1>
          <p className="mk-hero-sub">
            Milkiyat records title deeds on the Avalanche blockchain. Once the land registrar approves a property, nobody
            can change, delete or forge the record. Anyone can verify ownership in seconds, and sales settle with
            built-in escrow.
          </p>
          <div className="mk-hero-ctas">
            <Link to="/addasset" className="mk-btn mk-btn-primary mk-btn-lg">
              Register a property <i className="ri-arrow-right-line" />
            </Link>
            <Link to="/verify" className="mk-btn mk-btn-ghost mk-btn-lg">
              <i className="ri-search-eye-line" /> Verify a plot
            </Link>
          </div>
          <ul className="mk-hero-trust">
            <li>
              <i className="ri-check-line" /> Tamper-proof records
            </li>
            <li>
              <i className="ri-check-line" /> Fake documents detected
            </li>
            <li>
              <i className="ri-check-line" /> No double selling
            </li>
          </ul>
        </motion.div>
        <DeedCard />
      </div>
    </Container>
  </section>
);

export default Hero;
