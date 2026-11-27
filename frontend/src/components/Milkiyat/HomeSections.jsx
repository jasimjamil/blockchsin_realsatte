import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container } from "reactstrap";
import { CHAIN, IS_DEPLOYED } from "../../blockchain/config";
import { getReadContract } from "../../blockchain/contract";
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
