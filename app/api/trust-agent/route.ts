import { createHash } from "node:crypto";
import { NextResponse } from "next/server";

type WalletHistory = "new" | "established" | "longstanding";
type TransactionActivity = "low" | "consistent" | "high";
type RiskSignals = "none" | "one" | "multiple";

type AssessmentRequest = {
  caseReference?: unknown;
  identityEvidence?: unknown;
  walletHistory?: unknown;
  transactionActivity?: unknown;
  riskSignals?: unknown;
};

type BreakdownItem = {
  label: string;
  points: number;
  detail: string;
};

const isWalletHistory = (value: unknown): value is WalletHistory =>
  value === "new" || value === "established" || value === "longstanding";

const isTransactionActivity = (value: unknown): value is TransactionActivity =>
  value === "low" || value === "consistent" || value === "high";

const isRiskSignals = (value: unknown): value is RiskSignals =>
  value === "none" || value === "one" || value === "multiple";

function normalizeCaseReference(value: unknown) {
  const normalized = typeof value === "string" ? value.trim().toUpperCase() : "";

  if (!normalized) {
    return "DEMO-TRUST-001";
  }

  return normalized.replace(/[^A-Z0-9-_]/g, "").slice(0, 60) || "DEMO-TRUST-001";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AssessmentRequest;
    const caseReference = normalizeCaseReference(body.caseReference);
    const identityEvidence = body.identityEvidence === true;
    const walletHistory = isWalletHistory(body.walletHistory) ? body.walletHistory : "established";
    const transactionActivity = isTransactionActivity(body.transactionActivity)
      ? body.transactionActivity
      : "consistent";
    const riskSignals = isRiskSignals(body.riskSignals) ? body.riskSignals : "none";

    const breakdown: BreakdownItem[] = [
      {
        label: "Base assessment",
        points: 35,
        detail: "Starting point for this deterministic demo assessment.",
      },
      {
        label: "Identity-evidence attestation",
        points: identityEvidence ? 25 : 0,
        detail: identityEvidence
          ? "Reviewer confirmed that non-sensitive identity evidence was reviewed."
          : "No identity-evidence attestation was included.",
      },
    ];

    const walletPoints: Record<WalletHistory, number> = {
      new: 4,
      established: 10,
      longstanding: 15,
    };
    const walletDetail: Record<WalletHistory, string> = {
      new: "New wallet-history indicator.",
      established: "Established wallet-history indicator.",
      longstanding: "Longstanding wallet-history indicator.",
    };
    breakdown.push({
      label: "Wallet-history indicator",
      points: walletPoints[walletHistory],
      detail: walletDetail[walletHistory],
    });

    const activityPoints: Record<TransactionActivity, number> = {
      low: 4,
      consistent: 10,
      high: 15,
    };
    const activityDetail: Record<TransactionActivity, string> = {
      low: "Low transaction-activity indicator.",
      consistent: "Consistent transaction-activity indicator.",
      high: "High transaction-activity indicator.",
    };
    breakdown.push({
      label: "Transaction-activity indicator",
      points: activityPoints[transactionActivity],
      detail: activityDetail[transactionActivity],
    });

    const riskPoints: Record<RiskSignals, number> = {
      none: 0,
      one: -18,
      multiple: -38,
    };
    const riskDetail: Record<RiskSignals, string> = {
      none: "No self-reported risk signals selected.",
      one: "One self-reported risk signal selected.",
      multiple: "Multiple self-reported risk signals selected.",
    };
    breakdown.push({
      label: "Flagged risk signals",
      points: riskPoints[riskSignals],
      detail: riskDetail[riskSignals],
    });

    const rawScore = breakdown.reduce((total, item) => total + item.points, 0);
    const trustScore = Math.max(0, Math.min(100, rawScore));
    const riskLevel = trustScore >= 80 ? "LOW" : trustScore >= 55 ? "MEDIUM" : "HIGH";
    const decision = trustScore >= 80 ? "APPROVE" : trustScore >= 55 ? "REVIEW_REQUIRED" : "DECLINE";
    const issuedAt = new Date().toISOString();

    const reviewerSignals = [
      identityEvidence
        ? "Identity-evidence attestation is present."
        : "Identity-evidence attestation is missing; a reviewer should inspect available evidence.",
      walletDetail[walletHistory],
      activityDetail[transactionActivity],
      riskDetail[riskSignals],
      decision === "REVIEW_REQUIRED"
        ? "A human reviewer should inspect the available signals before taking action."
        : decision === "DECLINE"
          ? "The risk indicators require manual escalation before any onboarding decision."
          : "The result is a demo recommendation and remains subject to human review.",
    ];

    const proofPayload = JSON.stringify({
      version: "pharos-trust-agent-demo-v1",
      caseReference,
      trustScore,
      riskLevel,
      decision,
      issuedAt,
    });
    const proofFingerprint = createHash("sha256").update(proofPayload).digest("hex");

    return NextResponse.json({
      success: true,
      mode: "deterministic-demo-engine",
      caseReference,
      trustScore,
      riskLevel,
      decision,
      breakdown,
      reviewerSignals,
      issuedAt,
      proofFingerprint,
      privacyNotice:
        "This demo uses only non-sensitive review signals. Do not enter government ID numbers, BVN, NIN, phone numbers, email addresses, passwords, seed phrases, or document images.",
      pharosStatus: "testnet-ready-receipt-only",
      pharosNotice:
        "No blockchain transaction is submitted by this public demo. A future secure signer and Pharos testnet contract integration can anchor the proof fingerprint after reviewer confirmation.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to generate the demo trust assessment." },
      { status: 400 },
    );
  }
}
