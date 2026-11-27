import React, { useState } from "react";
import { getReadContract, readableError } from "../../blockchain/contract";
import { sha256File } from "../../utils/hash";
import "./milkiyat.css";

/** Upload a document and compare its fingerprint with the one stored on-chain. */
const DocumentCheck = ({ tokenId }) => {
  const [state, setState] = useState({ status: "idle" });

  const onFile = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    setState({ status: "checking", name: file.name });
    try {
      const hash = await sha256File(file);
      const ok = await getReadContract().verifyDocument(tokenId, hash);
      setState({ status: ok ? "ok" : "bad", name: file.name, hash });
    } catch (err) {
      setState({ status: "error", name: file.name, message: readableError(err) });
    }
  };

  return (
    <div>
      <label className="mk-file">
        <input type="file" accept=".pdf,image/*" onChange={onFile} />
        <i className="ri-file-search-line" /> Upload the deed someone gave you to check it
      </label>
      {state.status === "checking" && <p className="mk-muted" style={{ marginTop: 10 }}>Checking {state.name}…</p>}
      {state.status === "ok" && (
        <div className="mk-result mk-result-ok">
          <i className="ri-shield-check-fill" />
          <div>
            <strong>Original document.</strong> "{state.name}" exactly matches the fingerprint recorded on
            Avalanche.
          </div>
        </div>
      )}
      {state.status === "bad" && (
        <div className="mk-result mk-result-bad">
          <i className="ri-alarm-warning-fill" />
          <div>
            <strong>Fake or tampered document!</strong> "{state.name}" does not match the deed recorded on the
            blockchain. Even a one-letter change gives a different fingerprint.
            <div className="mk-mono mk-muted" style={{ marginTop: 6 }}>{state.hash}</div>
          </div>
        </div>
      )}
      {state.status === "error" && <div className="mk-result mk-result-bad">{state.message}</div>}
    </div>
  );
};

export default DocumentCheck;
