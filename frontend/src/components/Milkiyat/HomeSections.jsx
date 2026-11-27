import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useWallet } from "../../context/WalletContext";
import "./hero.css";
import { Container } from "reactstrap";
import { CHAIN, CONTRACT_ADDRESS, IS_DEPLOYED, explorerAddress } from "../../blockchain/config";
import { formatAvax, formatDate, getReadContract, shortAddress } from "../../blockchain/contract";
import { loadRecentActivity, loadStats } from "../../services/activity";
import { loadPropertyViews } from "../../services/propertyView";
import PropertyCard from "./PropertyCard";
import "./milkiyat.css";

const PROBLEMS = [
  { icon: "ri-file-damage-line", title: "Fake registries", text: "Forged papers and edited documents are hard to spot." },
  { icon: "ri-group-line", title: "Double selling", text: "The same plot gets sold to more than one buyer." },
  { icon: "ri-folder-warning-line", title: "File scams", text: "Housing society files that don't match a real plot." },
  { icon: "ri-time-line", title: "Slow transfers", text: "Many offices and steps, and months of waiting." },
];

export const ProblemSection = () => (
  <section style={{ padding: "50px 0" }}>
    <Container>
      <div className="text-center mk-section-kicker">The problem</div>
      <h2 className="text-center mk-section-title" style={{ margin: "6px 0 8px" }}>
        Paper land records can be changed
      </h2>
      <p className="text-center mk-muted" style={{ marginBottom: 30 }}>
        Land disputes fill Pakistan's courts. Paper records can be changed. Blockchain records can't.
      </p>
      <div className="mk-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        {PROBLEMS.map((p) => (
          <div className="mk-card" key={p.title} style={{ color: "#fff" }}>
            <i className={p.icon} style={{ fontSize: "2rem", color: "#e84142" }} />
            <h5 style={{ marginTop: 10 }}>{p.title}</h5>
            <p className="mk-muted" style={{ margin: 0 }}>
              {p.text}
            </p>
          </div>
        ))}
      </div>
    </Container>
  </section>
);

export const RecentProperties = () => {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(null);

  useEffect(() => {
    if (!IS_DEPLOYED) return;
    (async () => {
      try {
        const n = Number(await getReadContract().totalProperties());
        setTotal(n);
        const ids = Array.from({ length: Math.min(n, 3) }, (_, i) => n - i);
        setItems(await loadPropertyViews(ids));
      } catch {
        setTotal(null);
      }
    })();
  }, []);

  return (
    <section style={{ padding: "50px 0" }}>
      <Container>
        <div className="d-flex justify-content-between align-items-end flex-wrap gap-2" style={{ marginBottom: 24 }}>
          <div>
            <div className="mk-section-kicker">On-chain now</div>
            <h2 className="mk-section-title" style={{ margin: "4px 0 4px" }}>Latest registered properties</h2>
            <p className="mk-muted" style={{ margin: 0 }}>
              {total === null
                ? `Live from ${CHAIN.name}`
                : `${total} propert${total === 1 ? "y" : "ies"} recorded on ${CHAIN.name}`}
            </p>
          </div>
          <Link className="mk-btn mk-btn-ghost" to="/market">
            View marketplace
          </Link>
        </div>
        {items.length > 0 ? (
          <div className="mk-grid">
            {items.map((p) => (
              <PropertyCard key={p.tokenId} property={p} />
            ))}
          </div>
        ) : (
          <div className="mk-card mk-empty" style={{ color: "#fff" }}>
            <i className="ri-home-4-line mk-empty-icon" />
            <p className="mk-muted">No properties recorded yet. Be the first to register one.</p>
            <Link className="mk-btn mk-btn-primary" to="/addasset">
              Register a property
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
};

const ACTIVITY_TEXT = {
  0: { icon: "ri-government-line", color: "#ff6b4a", verb: "Registered" },
  1: { icon: "ri-exchange-line", color: "#1fa971", verb: "Sold" },
  2: { icon: "ri-user-shared-line", color: "#ffc371", verb: "Transferred by registrar" },
};

/** Live feed of the latest registrations, sales and transfers on the blockchain. */
export const ActivityFeed = () => {
  const [items, setItems] = useState(null);

  useEffect(() => {
    if (!IS_DEPLOYED) return setItems([]);
    loadRecentActivity()
      .then(setItems)
      .catch(() => setItems([]));
  }, []);

  if (!items || items.length === 0) return null;

  return (
    <section style={{ padding: "10px 0 50px" }}>
      <Container>
        <div className="mk-section-kicker">Transparency</div>
        <h2 className="mk-section-title" style={{ margin: "4px 0 4px" }}>Live activity</h2>
        <p className="mk-muted" style={{ marginBottom: 20 }}>
          Every change of ownership is public. Nothing can be hidden or edited later.
        </p>
        <div className="mk-card" style={{ padding: "6px 22px" }}>
          {items.map((a, i) => {
            const t = ACTIVITY_TEXT[a.kind] || ACTIVITY_TEXT[0];
            return (
              <Link
                key={i}
                to={`/asset/${a.tokenId}`}
                className="mk-activity-row"
                style={{ borderBottom: i < items.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none" }}
              >
                <i className={t.icon} style={{ color: t.color, fontSize: "1.5rem" }} />
                <div style={{ flex: 1 }}>
                  <strong>{t.verb}</strong> · Plot {a.property.plotId}, {a.property.city}
                  <div className="mk-muted">
                    {a.from ? (
                      <>
                        <span className="mk-mono">{shortAddress(a.from)}</span> →{" "}
                      </>
                    ) : (
                      "Owner "
                    )}
                    <span className="mk-mono">{shortAddress(a.owner)}</span>
                    {a.priceWei > 0n && <> · {formatAvax(a.priceWei)} AVAX</>}
                  </div>
                </div>
                <span className="mk-muted" style={{ whiteSpace: "nowrap" }}>
                  {formatDate(a.timestamp)}
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

/** Live numbers from the smart contract, right under the hero. */
export const LiveStats = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!IS_DEPLOYED) return;
    loadStats()
      .then(setStats)
      .catch(() => setStats(null));
  }, []);

  const tiles = [
    { icon: "ri-home-4-line", value: stats?.total, label: "Properties on-chain" },
    { icon: "ri-price-tag-3-line", value: stats?.forSale, label: "Listed for sale" },
    { icon: "ri-exchange-line", value: stats?.transfers, label: "Ownership transfers" },
  ];

  return (
    <section style={{ padding: "0 0 30px" }}>
      <Container>
        <div className="mk-stats">
          {tiles.map((t) => (
            <div className="mk-stat" key={t.label}>
              <i className={t.icon} />
              <div>
                <div className="mk-stat-value">{stats ? t.value : "–"}</div>
                <div className="mk-stat-label">{t.label}</div>
              </div>
            </div>
          ))}
          <a
            className="mk-stat mk-stat-link"
            href={explorerAddress(CONTRACT_ADDRESS) || undefined}
            target="_blank"
            rel="noreferrer"
          >
            <i className="ri-shield-check-line" />
            <div>
              <div className="mk-stat-value mk-mono" style={{ fontSize: "1rem" }}>
                {CONTRACT_ADDRESS ? shortAddress(CONTRACT_ADDRESS) : "Not deployed"}
              </div>
              <div className="mk-stat-label">
                Smart contract · {CHAIN.name} {explorerAddress(CONTRACT_ADDRESS) && <i className="ri-external-link-line" />}
              </div>
            </div>
          </a>
        </div>
        <p className="mk-muted text-center" style={{ marginTop: 10, fontSize: "0.8rem" }}>
          <span className="mk-live-dot" /> Live data read directly from the Avalanche blockchain
        </p>
      </Container>
    </section>
  );
};

const PROOF = [
  {
    flag: "🇺🇸",
    title: "Already happening on Avalanche",
    text: "Bergen County, New Jersey is putting ~370,000 property deeds (about $240B) on Avalanche with Balcony.",
    link: "https://www.avax.network/about/blog/240b-in-real-estate-is-coming-on-chain-with-balcony-and-avalanche",
  },
  {
    flag: "🇦🇪",
    title: "Governments are adopting it",
    text: "Dubai Land Department launched tokenized title deeds and issues token ownership certificates.",
    link: "https://cointelegraph.com/news/dubai-launches-first-licensed-tokenized-real-estate-project-in-mena-region",
  },
  {
    flag: "🇵🇰",
    title: "Pakistan is ready",
    text: "Sindh started a blockchain pilot for tamper-proof land records in 2025. Milkiyat shows how it can work for everyone.",
    link: "https://profit.pakistantoday.com.pk/2025/03/23/sindh-integrates-blockchain-for-secure-land-records/",
  },
];

/** Real-world proof that blockchain land registries are the direction governments are taking. */
export const ProofSection = () => (
  <section style={{ padding: "50px 0 20px" }}>
    <Container>
      <div className="text-center mk-section-kicker">Not just an idea</div>
      <h2 className="text-center mk-section-title" style={{ margin: "6px 0 8px" }}>
        Governments are already moving land records on-chain
      </h2>
      <p className="text-center mk-muted" style={{ marginBottom: 30 }}>
        Blockchain land registries are already being adopted around the world.
      </p>
      <div className="mk-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
        {PROOF.map((p) => (
          <a key={p.title} className="mk-card mk-proof" href={p.link} target="_blank" rel="noreferrer">
            <div style={{ fontSize: "2rem" }}>{p.flag}</div>
            <h5 style={{ marginTop: 8 }}>{p.title}</h5>
            <p className="mk-muted" style={{ marginBottom: 8 }}>
              {p.text}
            </p>
            <span className="mk-proof-link">
              Read more <i className="ri-arrow-right-up-line" />
            </span>
          </a>
        ))}
      </div>
    </Container>
  </section>
);

const STEPS = [
  { n: 1, role: "Owner", title: "Apply", text: "Upload the registry deed. Its digital fingerprint is created in the browser.", url: "/addasset" },
  { n: 2, role: "Registrar", title: "Review & approve", text: "The land officer checks the papers and records the deed on Avalanche.", url: "/registrar" },
  { n: 3, role: "Anyone", title: "Verify", text: "See the real owner and full history. Forged documents are caught instantly.", url: "/verify" },
  { n: 4, role: "Buyer", title: "Buy with escrow", text: "Payment and ownership move together in one transaction.", url: "/market" },
];

export const HowItWorks = () => (
  <section style={{ padding: "60px 0" }}>
    <Container>
      <div className="text-center" style={{ marginBottom: 34 }}>
        <div className="mk-section-kicker">How it works</div>
        <h2 className="mk-section-title" style={{ marginTop: 6 }}>
          From paper registry to permanent record
        </h2>
      </div>
      <div className="mk-how">
        {STEPS.map((s) => (
          <Link key={s.n} to={s.url} className="mk-how-step">
            <span className="mk-how-role">{s.role}</span>
            <div className="mk-how-num">{s.n}</div>
            <h5>{s.title}</h5>
            <p className="mk-muted" style={{ margin: 0 }}>
              {s.text}
            </p>
          </Link>
        ))}
      </div>
    </Container>
  </section>
);

export const FinalCta = () => {
  const wallet = useWallet();
  const navigate = useNavigate();
  const start = () => {
    if (wallet.demoAvailable) wallet.selectMode("owner");
    navigate("/addasset");
  };
  return (
    <Container>
      <div className="mk-cta">
        <div className="mk-section-kicker">Try it now</div>
        <h2 className="mk-section-title" style={{ margin: "8px 0 10px" }}>
          See the whole flow in under a minute
        </h2>
        <p className="mk-muted" style={{ maxWidth: 560, margin: "0 auto 24px" }}>
          Register a plot as the owner, approve it as the registrar, then verify it and catch a forged deed. No wallet
          setup needed.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="mk-btn mk-btn-primary mk-btn-lg" onClick={start}>
            Start as Owner <i className="ri-arrow-right-line" />
          </button>
          <Link to="/verify" className="mk-btn mk-btn-ghost mk-btn-lg">
            Verify a plot
          </Link>
        </div>
      </div>
    </Container>
  );
};
