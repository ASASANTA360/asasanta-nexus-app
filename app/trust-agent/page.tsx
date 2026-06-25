"use client";

import { useState, type FormEvent } from "react";

type WalletHistory = "new" | "established" | "longstanding";
type TransactionActivity = "low" | "consistent" | "high";
type RiskSignals = "none" | "one" | "multiple";

type AssessmentForm = {
  caseReference: string;
  identityEvidence: boolean;
  walletHistory: WalletHistory;
  transactionActivity: TransactionActivity;
  riskSignals: RiskSignals;
  privacyAcknowledged: boolean;
};

type BreakdownItem = {
  label: string;
  points: number;
  detail: string;
};

type AssessmentResult = {
  success: boolean;
  mode: string;
  caseReference: string;
  trustScore: number;
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  decision: "APPROVE" | "REVIEW_REQUIRED" | "DECLINE";
  breakdown: BreakdownItem[];
  reviewerSignals: string[];
  issuedAt: string;
  proofFingerprint: string;
  privacyNotice: string;
  pharosStatus: string;
  pharosNotice: string;
};

const initialForm: AssessmentForm = {
  caseReference: "DEMO-PHAROS-001",
  identityEvidence: true,
  walletHistory: "established",
  transactionActivity: "consistent",
  riskSignals: "none",
  privacyAcknowledged: false,
};

function formatPoints(points: number) {
  return points > 0 ? `+${points}` : String(points);
}

function riskClasses(riskLevel: AssessmentResult["riskLevel"]) {
  if (riskLevel === "LOW") {
    return "border-emerald-300/25 bg-emerald-300/10 text-emerald-100";
  }

  if (riskLevel === "MEDIUM") {
    return "border-amber-200/25 bg-amber-200/10 text-amber-100";
  }

  return "border-rose-300/25 bg-rose-300/10 text-rose-100";
}

export default function TrustAgentPage() {
  const [form, setForm] = useState<AssessmentForm>(initialForm);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copyMessage, setCopyMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.privacyAcknowledged) {
      setError("Please confirm that you will use only non-sensitive demo signals.");
      return;
    }

    setLoading(true);
    setError("");
    setCopyMessage("");

    try {
      const response = await fetch("/api/trust-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caseReference: form.caseReference,
          identityEvidence: form.identityEvidence,
          walletHistory: form.walletHistory,
          transactionActivity: form.transactionActivity,
          riskSignals: form.riskSignals,
        }),
      });

      const data = (await response.json()) as AssessmentResult | { error?: string };

      if (!response.ok || !("success" in data) || !data.success) {
        throw new Error("error" in data ? data.error : "Unable to run the demo assessment.");
      }

      setResult(data);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to run the demo assessment.");
    } finally {
      setLoading(false);
    }
  }

  async function copyProofFingerprint() {
    if (!result) {
      return;
    }

    try {
      await navigator.clipboard.writeText(result.proofFingerprint);
      setCopyMessage("Proof fingerprint copied.");
    } catch {
      setCopyMessage("Copy is unavailable in this browser. Select the fingerprint manually.");
    }
  }

  function downloadReceipt() {
    if (!result) {
      return;
    }

    const receipt = new Blob([JSON.stringify(result, null, 2)], {
      type: "application/json",
    });
    const objectUrl = URL.createObjectURL(receipt);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = `${result.caseReference.toLowerCase()}-pharos-trust-receipt.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-8 text-slate-100 sm:py-12">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_10%_0%,_rgba(168,85,247,0.16),_transparent_32%),radial-gradient(circle_at_90%_18%,_rgba(34,211,238,0.12),_transparent_28%)]" />

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-center sm:justify-between">
          <a href="/" className="flex items-center gap-3 font-semibold">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-300 to-cyan-300 text-lg font-black text-slate-950">A</span>
            <span>Asasanta Nexus <span className="text-fuchsia-200">AI Trust Agent</span></span>
          </a>
          <a href="/" className="text-sm text-slate-300 transition hover:text-white">← Back to overview</a>
        </div>

        <section className="grid gap-9 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Privacy-first demo</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Run an explainable trust assessment.</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
              Use non-sensitive demo signals to generate a transparent score, reviewer signals, and a Pharos testnet-ready proof receipt.
            </p>

            <div className="mt-7 rounded-2xl border border-amber-200/20 bg-amber-200/[0.07] p-5 text-sm leading-6 text-amber-50">
              <p className="font-bold">Do not enter sensitive personal data.</p>
              <p className="mt-1 text-amber-100/80">This demo never requests NIN, BVN, government ID numbers, phone numbers, email addresses, passwords, seed phrases, or document images.</p>
            </div>

            <div className="mt-7 space-y-4 rounded-2xl border border-white/10 bg-slate-900/60 p-6">
              <p className="font-bold">What this prototype demonstrates</p>
              {[
                "Deterministic and explainable demo scoring",
                "Human-review recommendation rather than autonomous approval",
                "Downloadable JSON assessment receipt",
                "SHA-256 proof fingerprint for future Pharos testnet anchoring",
              ].map((item) => (
                <div key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-fuchsia-950/20 sm:p-8">
            <div className="flex flex-col gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold">Demo review signals</h2>
                <p className="mt-1 text-sm text-slate-400">All fields below are non-sensitive prototype inputs.</p>
              </div>
              <span className="w-fit rounded-full bg-fuchsia-200/10 px-3 py-1.5 text-xs font-semibold text-fuchsia-100">PHAROS TESTNET MVP</span>
            </div>

            <div className="mt-7 space-y-6">
              <label className="block">
                <span className="text-sm font-semibold text-slate-200">Case reference</span>
                <span className="mt-1 block text-xs leading-5 text-slate-400">Use a demo label only, for example DEMO-PHAROS-001. Do not use a person&apos;s name or account number.</span>
                <input
                  value={form.caseReference}
                  onChange={(event) => setForm((current) => ({ ...current, caseReference: event.target.value }))}
                  maxLength={60}
                  pattern="[A-Za-z0-9_-]+"
                  required
                  className="mt-3 w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/60"
                  placeholder="DEMO-PHAROS-001"
                />
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="rounded-2xl border border-white/10 bg-slate-950/55 p-4">
                  <span className="text-sm font-semibold">Identity-evidence attestation</span>
                  <span className="mt-1 block text-xs leading-5 text-slate-400">Confirm only that a reviewer saw appropriate evidence. Do not enter or upload that evidence here.</span>
                  <span className="mt-4 flex cursor-pointer items-center gap-3 text-sm text-slate-200">
                    <input
                      type="checkbox"
                      checked={form.identityEvidence}
                      onChange={(event) => setForm((current) => ({ ...current, identityEvidence: event.target.checked }))}
                      className="h-4 w-4 accent-cyan-300"
                    />
                    Evidence reviewed
                  </span>
                </label>

                <label className="block rounded-2xl border border-white/10 bg-slate-950/55 p-4">
                  <span className="text-sm font-semibold">Wallet-history indicator</span>
                  <select
                    value={form.walletHistory}
                    onChange={(event) => setForm((current) => ({ ...current, walletHistory: event.target.value as WalletHistory }))}
                    className="mt-4 w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-300/60"
                  >
                    <option value="new">New history</option>
                    <option value="established">Established history</option>
                    <option value="longstanding">Longstanding history</option>
                  </select>
                </label>

                <label className="block rounded-2xl border border-white/10 bg-slate-950/55 p-4">
                  <span className="text-sm font-semibold">Transaction-activity indicator</span>
                  <select
                    value={form.transactionActivity}
                    onChange={(event) => setForm((current) => ({ ...current, transactionActivity: event.target.value as TransactionActivity }))}
                    className="mt-4 w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-300/60"
                  >
                    <option value="low">Low activity</option>
                    <option value="consistent">Consistent activity</option>
                    <option value="high">High activity</option>
                  </select>
                </label>

                <label className="block rounded-2xl border border-white/10 bg-slate-950/55 p-4">
                  <span className="text-sm font-semibold">Self-reported risk signals</span>
                  <select
                    value={form.riskSignals}
                    onChange={(event) => setForm((current) => ({ ...current, riskSignals: event.target.value as RiskSignals }))}
                    className="mt-4 w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-300/60"
                  >
                    <option value="none">No flagged signals</option>
                    <option value="one">One flagged signal</option>
                    <option value="multiple">Multiple flagged signals</option>
                  </select>
                </label>
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-cyan-200/15 bg-cyan-200/[0.04] p-4 text-sm leading-6 text-slate-200">
                <input
                  type="checkbox"
                  checked={form.privacyAcknowledged}
                  onChange={(event) => setForm((current) => ({ ...current, privacyAcknowledged: event.target.checked }))}
                  className="mt-1 h-4 w-4 shrink-0 accent-cyan-300"
                />
                <span>I confirm that this assessment uses only non-sensitive demo signals and is not an official KYC, credit, legal, or compliance decision.</span>
              </label>

              {error ? <p className="rounded-xl border border-rose-300/20 bg-rose-300/10 px-4 py-3 text-sm text-rose-100">{error}</p> : null}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-gradient-to-r from-fuchsia-300 to-cyan-300 px-6 py-4 font-bold text-slate-950 transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60"
              >
                {loading ? "Generating explainable assessment…" : "Generate trust assessment"}
              </button>
            </div>
          </form>
        </section>

        {result ? (
          <section className="pb-16">
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-cyan-950/20 sm:p-8">
              <div className="flex flex-col gap-6 border-b border-white/10 pb-7 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">Assessment receipt</p>
                  <h2 className="mt-2 text-3xl font-black">{result.caseReference}</h2>
                  <p className="mt-2 text-sm text-slate-400">Issued {new Date(result.issuedAt).toLocaleString()}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <span className={`rounded-xl border px-4 py-2 text-sm font-bold ${riskClasses(result.riskLevel)}`}>{result.riskLevel} RISK</span>
                  <span className="rounded-xl border border-fuchsia-200/20 bg-fuchsia-200/10 px-4 py-2 text-sm font-bold text-fuchsia-100">{result.decision.replace("_", " ")}</span>
                </div>
              </div>

              <div className="mt-7 grid gap-6 lg:grid-cols-[0.62fr_1.38fr]">
                <div className="rounded-3xl border border-white/10 bg-slate-950/65 p-6 text-center">
                  <p className="text-sm text-slate-400">Explainable trust score</p>
                  <div
                    className="mx-auto mt-5 grid h-44 w-44 place-items-center rounded-full"
                    style={{ background: `conic-gradient(#67e8f9 ${result.trustScore * 3.6}deg, rgba(255,255,255,0.08) 0deg)` }}
                  >
                    <div className="grid h-36 w-36 place-items-center rounded-full bg-slate-950">
                      <div>
                        <p className="text-5xl font-black">{result.trustScore}</p>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">out of 100</p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-6 text-slate-300">This deterministic prototype score is provided for demonstration and human review only.</p>
                </div>

                <div className="grid gap-6">
                  <div className="rounded-2xl border border-white/10 bg-slate-950/45 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-bold">Score breakdown</h3>
                      <span className="text-sm text-slate-400">Visible factors</span>
                    </div>
                    <div className="mt-4 space-y-3">
                      {result.breakdown.map((item) => (
                        <div key={item.label} className="flex gap-4 rounded-xl border border-white/5 bg-white/[0.025] p-4">
                          <span className={`grid h-9 w-12 shrink-0 place-items-center rounded-lg text-sm font-bold ${item.points < 0 ? "bg-rose-300/10 text-rose-100" : "bg-cyan-300/10 text-cyan-100"}`}>{formatPoints(item.points)}</span>
                          <div>
                            <p className="font-semibold">{item.label}</p>
                            <p className="mt-1 text-sm leading-6 text-slate-400">{item.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-950/45 p-5">
                    <h3 className="font-bold">Reviewer signals</h3>
                    <div className="mt-4 space-y-3">
                      {result.reviewerSignals.map((signal) => (
                        <div key={signal} className="flex gap-3 text-sm leading-6 text-slate-300">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-fuchsia-200" />
                          <span>{signal}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-cyan-200/15 bg-cyan-200/[0.04] p-5">
                  <p className="text-sm font-semibold text-cyan-100">SHA-256 proof fingerprint</p>
                  <p className="mt-3 break-all rounded-xl border border-white/10 bg-slate-950/75 p-3 font-mono text-xs leading-6 text-slate-300">{result.proofFingerprint}</p>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <button type="button" onClick={copyProofFingerprint} className="rounded-xl border border-cyan-200/20 px-4 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-200/10">Copy fingerprint</button>
                    <button type="button" onClick={downloadReceipt} className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-100">Download JSON receipt</button>
                  </div>
                  {copyMessage ? <p className="mt-3 text-xs text-cyan-100">{copyMessage}</p> : null}
                </div>

                <div className="rounded-2xl border border-fuchsia-200/15 bg-fuchsia-200/[0.04] p-5">
                  <p className="text-sm font-semibold text-fuchsia-100">Pharos proof status</p>
                  <p className="mt-3 rounded-xl border border-white/10 bg-slate-950/75 px-3 py-2 font-mono text-xs text-slate-300">{result.pharosStatus}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{result.pharosNotice}</p>
                  <button type="button" disabled className="mt-4 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-400">Secure signer not configured</button>
                </div>
              </div>

              <p className="mt-6 rounded-xl border border-white/10 bg-black/20 p-4 text-xs leading-6 text-slate-400">{result.privacyNotice}</p>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
