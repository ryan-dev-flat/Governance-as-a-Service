# GaaS Studio: Governed Action Gateway Network

![GaaS Studio](https://img.shields.io/badge/Status-Prototype-emerald.svg) ![React](https://img.shields.io/badge/React-19-blue.svg) ![Tailwind](https://img.shields.io/badge/TailwindCSS-v4-38bdf8.svg)

**GaaS Studio** is a cutting-edge, client-side web application designed to visualize, manage, and govern trust-first agentic workflows. It acts as the execution control plane for autonomous AI agents, ensuring that all side-effectful actions pass through a strict, observable, and human-verifiable gateway.

This application translates a highly complex, backend-heavy conceptual architecture into a compelling, visually stunning, and easy-to-use "mission control" interface.

---

## 🎯 Core Use Cases

GaaS Studio is built for Platform Operations, AI Engineering, and Risk/Compliance teams who need to safely deploy autonomous systems.

1. **AI Agent Governance:** Safely deploy autonomous agents by enforcing strict policy boundaries. Ensure agents can plan and draft, but cannot execute consequential actions without passing policy checks.
2. **Human-in-the-Loop (HITL) Operations:** Seamlessly route high-risk actions (e.g., deleting a database record, modifying billing) or low-trust escalations to human operators before execution.
3. **Zero-Trust Microservices:** Utilize Federated Trust Attestations to share cryptographic trust signals across tenant boundaries, solving the "cold start" trust problem for new agents or services.
4. **Compliance & Audit:** Maintain an immutable, observable ledger of every decision made by AI agents, complete with deterministic reason codes and trust deltas.

---

## 🧩 Features & Functionality

The application is divided into five core modules, accessible via the main sidebar:

### 1. 📊 Overview Dashboard
A high-level telemetry view providing real-time insights into the gateway's performance.
* **Metrics:** Tracks Safe Allows, Policy Blocks, HITL Approvals, and Average Trust Deltas.
* **Gateway Decisions Chart:** A visual breakdown of action dispositions over time.
* **HITL SLA Metrics:** Monitors average resolution times and SLA breaches to ensure human reviewers are not bottlenecking the system.

### 2. 🔀 Workflow Builder (Visualizer)
A visual representation of the Directed Acyclic Graph (DAG) that powers the agentic workflow.
* Maps the exact flow of actions: `Intake → Router → Planner → Gateway → Executor / HITL / Fallback`.
* Provides a clear mental model of where policies are evaluated and where human intervention occurs.

### 3. 📡 Live Traces (Decision & Evidence Logger)
A real-time, searchable feed of all agent actions and gateway decisions.
* Displays the agent's intent, calculated risk level, and current trust score.
* Shows the deterministic decision (`ALLOW`, `WARN`, `REQUIRE_APPROVAL`, `BLOCK`) and the specific reason code (e.g., `policy_match_safe`, `low_trust_escalation`).

### 4. 🛡️ HITL Review Queue
The operational interface for human reviewers to manage held actions.
* Displays high-impact actions and low-trust escalations that require human intervention.
* Provides deep context, SLA countdowns, and trust scores.
* Allows operators to **Approve**, **Reject**, or **Modify** the pending agent actions.

### 5. 🔐 Federated Trust Registry
Manages cryptographic identities and verifies portable trust signals across the network.
* **Recent Attestations:** Displays a feed of signed trust signals (JWT payloads) detailing the issuer, subject, trust score, and cryptographic signature validity.
* **Registered Issuers:** Tracks participating entities (Internal Services, External Tenants, AI Agents), their status, and their public key IDs.

---

## 🛠️ Technical Stack

This project is a modern Single Page Application (SPA) built with a focus on performance, maintainability, and a "Specialist Tool" aesthetic.

* **Framework:** React 19 + Vite
* **Styling:** Tailwind CSS v4 (using a dark, technical `zinc` and `emerald` palette)
* **Icons:** Lucide React
* **Data Visualization:** Recharts
* **Architecture:** Client-side only (currently utilizing mock data to demonstrate UI/UX states)

---

## 🚀 Getting Started

To run the GaaS Studio locally:

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start the Development Server:**
   ```bash
   npm run dev
   ```

3. **Build for Production:**
   ```bash
   npm run build
   ```

---

## 🧠 The "Trust-First" Philosophy

GaaS Studio does not assume AI agents are inherently safe. Instead, it enforces a two-layer design:
1. **Governed Action Gateway:** The execution control plane that evaluates declarative policies and trust scores before any side-effect occurs.
2. **Federated Trust Attestation:** A layer for portable trust signals, allowing different systems to write and read signed compliance signals, improving cold-start decisions and accelerating risk triage.

*Degrade Ladder:* If an agent's trust drops, the system gracefully degrades by increasing approvals, disabling side-effectful tools, constraining outputs to templates, and finally holding execution for human review.
