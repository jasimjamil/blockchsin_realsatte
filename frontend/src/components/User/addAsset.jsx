// Apply to register a property (Owner). The registrar reviews and approves it.
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { useWallet } from "../../context/WalletContext";
import { CITIES, IS_DEPLOYED } from "../../blockchain/config";
import { findTokenByPlot, normalizeCity, normalizePlotId, readableError } from "../../blockchain/contract";
import { createApplication, STORE_MODE } from "../../services/store";
import { sha256File } from "../../utils/hash";
import { downloadFile, makeDeedFile, makeTamperedDeedFile } from "../../utils/samplePdf";
import ApplicationTimeline from "../Milkiyat/ApplicationTimeline";
import samplePhoto from "../../assets/images/home3.jpeg";
import { ChainNotice, ConnectPrompt } from "../Milkiyat/Notices";
import "../Milkiyat/milkiyat.css";

const EMPTY = {
  ownerName: "",
  plotId: "",
  city: "Lahore",
  location: "",
  areaSqft: "",
  propertyType: "House",
  description: "",
};

const AddAsset = () => {
  const wallet = useWallet();
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [photo, setPhoto] = useState(null);
  const [deed, setDeed] = useState(null);
  const [deedHash, setDeedHash] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [doneId, setDoneId] = useState("");
  const [sample, setSample] = useState(null); // details used to generate the sample deed
  const [submitted, setSubmitted] = useState(null);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const setDeedFile = async (file) => {
    setDeed(file || null);
    setDeedHash(file ? await sha256File(file) : "");
  };

  const onDeed = async (e) => {
    setSample(null);
    await setDeedFile(e.target.files[0]);
  };

  // One click: realistic sample data + a generated sample deed PDF + photo.
  const fillSample = async () => {
    const n = Math.floor(1000 + Math.random() * 9000);
    const cities = [
      ["Lahore", "DHA Phase 6", "DHA"],
      ["Islamabad", "F-7 Markaz", "F7"],
      ["Karachi", "Bahria Town", "BTK"],
      ["Rawalpindi", "Bahria Phase 8", "BP8"],
    ];
    const [city, location, prefix] = cities[n % cities.length];
    const names = ["Ahmed Khan", "Ayesha Malik", "Usman Tariq", "Fatima Raza"];
    const d = {
      ownerName: names[n % names.length],
      plotId: `${prefix}-${n}`,
      city,
      location,
      areaSqft: [1125, 2250, 4500][n % 3],
      propertyType: "House",
      description: "Sample property for the demo",
    };
    setForm({ ...d, areaSqft: String(d.areaSqft) });
    const deedDetails = {
      ...d,
      ownerWallet: wallet.account,
      registryNo: `MLK-2026-${n}`,
      date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
    };
    setSample(deedDetails);
    await setDeedFile(makeDeedFile(deedDetails));
    try {
      const blob = await (await fetch(samplePhoto)).blob();
      setPhoto(new File([blob], "house.jpg", { type: blob.type }));
    } catch {
      /* photo is optional */
    }
    toast.info("Sample data and a sample deed PDF were added");
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!deed) return toast.error("Please upload the registry / deed document");
    setSubmitting(true);
    try {
      const plotId = normalizePlotId(form.plotId);
      const city = normalizeCity(form.city);

      // Check the blockchain first: is this plot already registered?
      if (IS_DEPLOYED) {
        const existing = await findTokenByPlot(city, plotId);
        if (existing) {
          toast.error(`Plot ${plotId}, ${city} is already registered on the blockchain (Deed #${existing}).`);
          return;
        }
      }

      const id = await createApplication(
        {
          ...form,
          plotId,
          city,
          areaSqft: Number(form.areaSqft),
          ownerWallet: wallet.account,
          docHash: deedHash,
          deedName: deed.name,
        },
        { photo, deed }
      );
      setDoneId(id);
      setSubmitted({ plotId, city, sample, deed });
      setForm(EMPTY);
      setSample(null);
      setPhoto(null);
      setDeed(null);
      setDeedHash("");
      toast.success("Application submitted to the registrar");
    } catch (err) {
      toast.error(readableError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mk-page">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="mk-page-title">Register Your Property</h1>
        <p className="mk-page-sub">
          Apply once. After the land registrar verifies your documents, your property is recorded on the Avalanche
          blockchain as a digital title deed (NFT). Nobody can change, delete or forge it after that.
        </p>

        <ChainNotice />

        {!wallet.account ? (
          <ConnectPrompt text="Connect the owner's wallet. The property will be registered to this wallet." />
        ) : doneId ? (
          <div className="mk-card">
            <div className="mk-empty" style={{ paddingBottom: 16 }}>
              <i className="ri-checkbox-circle-line mk-empty-icon" style={{ color: "#1fa971" }} />
              <h4>Application submitted</h4>
              <p className="mk-muted" style={{ marginBottom: 0 }}>
                Plot <strong>{submitted?.plotId}</strong>, {submitted?.city} · Reference{" "}
                <strong className="mk-mono">{doneId}</strong>
              </p>
            </div>
            <ApplicationTimeline status="pending" />
            {submitted?.deed && (
              <div className="mk-alert mk-alert-info" style={{ marginTop: 20, marginBottom: 0 }}>
                <strong>Keep these for the Verify step:</strong>{" "}
                <button className="mk-link-btn" onClick={() => downloadFile(submitted.deed)}>
                  download the original deed
                </button>
                {submitted.sample && (
                  <>
                    {" "}and{" "}
                    <button className="mk-link-btn" onClick={() => downloadFile(makeTamperedDeedFile(submitted.sample))}>
                      a forged copy (owner name changed)
                    </button>
                  </>
                )}
                .
              </div>
            )}
            <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 22, flexWrap: "wrap" }}>
              {wallet.isDemo ? (
                <button className="mk-btn mk-btn-primary" onClick={() => { wallet.selectMode("registrar"); navigate("/registrar"); }}>
                  <i className="ri-government-line" /> Next: review as Registrar
                </button>
              ) : (
                <Link className="mk-btn mk-btn-primary" to="/assets">
                  Track in My Properties
                </Link>
              )}
              <button className="mk-btn mk-btn-ghost" onClick={() => setDoneId("")}>
                Submit another property
              </button>
            </div>
          </div>
        ) : (
          <form className="mk-card" onSubmit={onSubmit}>
            <div className="mk-sample-bar">
              <span>
                <strong>Just trying it out?</strong>{" "}
                <span className="mk-muted">Fill the form with sample data and a generated sample deed PDF.</span>
              </span>
              <button type="button" className="mk-btn mk-btn-primary" onClick={fillSample}>
                <i className="ri-magic-line" /> Fill with sample data
              </button>
            </div>
            <div className="mk-form-grid">
              <div className="mk-field">
                <label>Owner name</label>
                <input name="ownerName" value={form.ownerName} onChange={onChange} placeholder="Ali Khan" required />
                <div className="mk-hint">Kept off-chain. Only the wallet address goes on the blockchain.</div>
              </div>
              <div className="mk-field">
                <label>Owner wallet</label>
                <input value={wallet.account} disabled />
                <div className="mk-hint">The deed NFT will be issued to this wallet.</div>
              </div>
              <div className="mk-field">
                <label>Plot / Khasra number</label>
                <input name="plotId" value={form.plotId} onChange={onChange} placeholder="e.g. DHA-P6-H-123" required />
              </div>
              <div className="mk-field">
                <label>City</label>
                <select name="city" value={form.city} onChange={onChange}>
                  {CITIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="mk-field">
                <label>Society / Area</label>
                <input name="location" value={form.location} onChange={onChange} placeholder="DHA Phase 6" required />
              </div>
              <div className="mk-field">
                <label>Area (sq ft)</label>
                <input
                  name="areaSqft"
                  type="number"
                  min="1"
                  value={form.areaSqft}
                  onChange={onChange}
                  placeholder="2250"
                  required
                />
              </div>
              <div className="mk-field">
                <label>Property type</label>
                <select name="propertyType" value={form.propertyType} onChange={onChange}>
                  <option>House</option>
                  <option>Plot</option>
                  <option>Apartment</option>
                  <option>Commercial</option>
                  <option>Agricultural land</option>
                </select>
              </div>
              <div className="mk-field">
                <label>Description</label>
                <input name="description" value={form.description} onChange={onChange} placeholder="10 marla, corner" />
              </div>

              <div className="mk-field">
                <label>Property photo</label>
                <label className="mk-file">
                  <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files[0] || null)} />
                  <i className="ri-image-add-line" /> {photo ? photo.name : "Click to upload a photo"}
                </label>
                {photo && <img className="mk-preview" src={URL.createObjectURL(photo)} alt="preview" />}
              </div>
              <div className="mk-field">
                <label>Registry / deed document</label>
                <label className="mk-file">
                  <input type="file" accept=".pdf,image/*" onChange={onDeed} />
                  <i className="ri-file-shield-2-line" /> {deed ? deed.name : "Click to upload the deed (PDF or image)"}
                </label>
                {sample && deed && (
                  <div className="mk-hint">
                    <i className="ri-file-pdf-2-line" /> Generated sample deed ·{" "}
                    <button type="button" className="mk-link-btn" onClick={() => downloadFile(deed)}>
                      preview / download
                    </button>
                  </div>
                )}
                {deedHash && (
                  <div className="mk-hint">
                    Digital fingerprint (SHA-256): <span className="mk-mono">{deedHash}</span>
                  </div>
                )}
              </div>
            </div>

            {STORE_MODE === "local" && (
              <div className="mk-alert mk-alert-info" style={{ marginTop: 18 }}>
                <i className="ri-information-line" /> Demo mode: applications are saved in this browser. Add Firebase
                config in <code>.env</code> to share them across devices.
              </div>
            )}

            <button className="mk-btn mk-btn-primary mk-btn-block" style={{ marginTop: 20 }} disabled={submitting}>
              {submitting ? "Submitting…" : "Submit to Registrar"}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default AddAsset;
