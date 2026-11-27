import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container } from "reactstrap";
import { CHAIN, IS_DEPLOYED } from "../../blockchain/config";
import { formatAvax, formatDate, getReadContract, shortAddress } from "../../blockchain/contract";
import { loadRecentActivity } from "../../services/activity";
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
      <h3 className="text-center" style={{ color: "#fff", marginBottom: 8 }}>
        The problem Milkiyat solves
      </h3>
      <p className="text-center mk-muted" style={{ marginBottom: 30 }}>
        Land disputes fill Pakistan's courts. Paper records can be changed. Blockchain records can't.
      </p>
      <div className="mk-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        {PROBLEMS.map((p) => (
          <div className="mk-card" key={p.title} style={{ color: "#fff" }}>
            <i className={p.icon} style={{ fontSize: "2rem", color: "#e250e5" }} />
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
            <h3 style={{ color: "#fff", marginBottom: 4 }}>Latest on the blockchain</h3>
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
  0: { icon: "ri-government-line", color: "#7c7ff8", verb: "Registered" },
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
        <h3 style={{ color: "#fff", marginBottom: 4 }}>Live activity</h3>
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
