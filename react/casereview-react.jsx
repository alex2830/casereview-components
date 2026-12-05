/* CaseReview — React sketch of the same contract: evidence and thread are
   data; the decision form appends a system entry and locks. Pair with
   components/casereview.css. */
import React, { useState } from "react";

export function CaseReview({ caseData, evidence, documents, initialThread }) {
  const [thread, setThread] = useState(initialThread);
  const [decided, setDecided] = useState(false);
  const [outcome, setOutcome] = useState("reduce");
  const [amount, setAmount] = useState(300);
  const [why, setWhy] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!why.trim()) return;
    setThread((t) => [...t, { who: "Decision · Reviewer · just now", kind: "system",
      text: `${outcome} — settlement $${Number(amount).toLocaleString("en-US")}. ${why}` }]);
    setDecided(true);
  }

  return (
    <div className="case">
      <div className="case__head">
        <h2>{caseData.id}</h2><span className="meta">{caseData.meta}</span>
        <span className={`status${decided ? " decided" : ""}`}>{decided ? "Decided" : "Under review"}</span>
        <span className="amount">${caseData.amount.toLocaleString("en-US")}</span>
      </div>
      <div className="case__grid">
        <div className="case__main">
          <h3>Evidence — PO lines</h3>
          <table className="ev-table"><tbody>
            {evidence.map((r) => (
              <tr key={r.line}><td>{r.line}</td><td>{r.item}</td><td>{r.promised}</td><td>{r.received}</td><td className="num">${r.fine}</td></tr>
            ))}
          </tbody></table>
          <h3>Documents</h3>
          {documents.map((d) => <div className="doc" key={d}><i>PDF</i>{d}</div>)}
          <h3 style={{ marginTop: 24 }}>Rebuttal thread</h3>
          <div className="thread">
            {thread.map((m, i) => (
              <div className={`msg ${m.kind}`} key={i}><div className="who">{m.who}</div><p>{m.text}</p></div>
            ))}
          </div>
        </div>
        <div className="case__side">
          <form className="decision" onSubmit={submit}>
            <h3>Decision</h3>
            <div className="radio-row">
              {["uphold", "reduce", "dismiss"].map((o) => (
                <label key={o}><input type="radio" name="outcome" checked={outcome === o} disabled={decided}
                  onChange={() => setOutcome(o)} /> {o[0].toUpperCase() + o.slice(1)} the fine{o === "reduce" ? " to a settlement" : o === "uphold" ? " in full" : ""}</label>
              ))}
            </div>
            <label>Settlement amount ($)</label>
            <input type="number" value={amount} disabled={decided} onChange={(e) => setAmount(e.target.value)} />
            <label>Rationale (becomes part of the record)</label>
            <textarea value={why} disabled={decided} onChange={(e) => setWhy(e.target.value)} />
            <button type="submit" disabled={decided}>Record decision</button>
          </form>
        </div>
      </div>
    </div>
  );
}
