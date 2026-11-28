/**
 * Open-source engineering projects.
 *
 * Main portfolio cards use concise previews; each project has a dedicated
 * detail page carrying the problem, implementation, architecture and
 * engineering trade-offs. Content is limited to claims verified against the
 * project READMEs, source and the resume notes.
 */

export interface ProjectArchitectureNode {
  id: string;
  label: string;
  detail: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  implementation: string[];
  capabilities: string[];
  /** Design decisions and their cost — only claims supported by the repo. */
  tradeoffs: string[];
  impact: {
    headline: string;
    description: string;
    detail?: string;
  };
  stack: string[];
  architecture: ProjectArchitectureNode[];
  repository: {
    href: string;
    label: string;
  };
}

export const projects: Project[] = [
  {
    id: "alert-enrichment",
    name: "Alert Enrichment Service for Alertmanager",
    category: "SRE Tooling / Alerting",
    summary:
      "A FastAPI webhook that turns Alertmanager pages into one Slack message enriched with live Kubernetes pod state, rollout state and previous-container logs.",
    problem:
      "A PodCrashLooping webhook gives you a pod name and a runbook link. The reason is scattered across the cluster: restart counts, rollout state, previous-container logs, node pressure and warning events. The first five minutes of every incident go into gathering context, and duplicate alerts about the same broken pod make the noise worse.",
    solution:
      "Built a Python (FastAPI) service that receives Alertmanager v4 payloads, reserves a per-incident dedup key before enriching, reads pod state, owner, rollout, previous-container logs and warning events from the Kubernetes API inside a 4-second budget, then publishes a single Slack Block Kit message. Partial context is always sent rather than dropping an alert, and the service ships with a Helm chart, read-only RBAC and a Redis-backed dedup mode.",
    implementation: [
      "Accepts Alertmanager v4 webhook payloads and groups alerts by cluster, namespace, pod, container and severity.",
      "Reserves an incident dedup key before enrichment using in-memory or Redis Lua reservations, with stale reservations reclaimed after a configured TTL.",
      "Reads pod status, owner, rollout state, warning events and previous-container logs from the Kubernetes API inside a 4-second request budget.",
      "Renders Slack Block Kit messages with escaped log text, enforced block and character limits, and runbook, dashboard and pre-scoped silence links.",
      "Ships a Helm chart with RBAC, probes, PodDisruptionBudget and secret handling, plus CI across Python 3.12 and 3.13.",
    ],
    capabilities: [
      "Alertmanager incident-key grouping",
      "Pod, owner and rollout enrichment",
      "Previous-container log capture",
      "Memory or Redis deduplication",
      "Slack Block Kit alerts with silence links",
    ],
    tradeoffs: [
      "Dedup is reserved before enrichment so a retried webhook cannot produce a second Slack message; stale reservations are reclaimed if a replica crashes mid-request.",
      "Kubernetes calls run inside a 4s request budget with 1.5s connect and 3s read hard timeouts, because the outer wait alone does not stop the synchronous client's worker thread.",
      "In-memory dedup is the default; Redis with an atomic Lua reservation is opt-in for multi-replica deployments, where two pods could otherwise claim the same incident key.",
    ],
    impact: {
      headline: "×3 alerts → one Slack message",
      description:
        "Merges duplicate alerts into a single actionable Slack message, with 75 passing tests and 91.34% branch coverage behind it.",
      detail: "Partial context is always delivered instead of dropping an alert.",
    },
    stack: ["Python", "FastAPI", "Kubernetes API", "Slack API", "Docker"],
    architecture: [
      {
        id: "alertmanager",
        label: "Alertmanager",
        detail: "Fires v4 alert payloads to the webhook",
      },
      {
        id: "webhook",
        label: "FastAPI Webhook",
        detail: "Parses and groups alerts by incident key",
      },
      {
        id: "dedupe",
        label: "Dedup Reservation",
        detail: "Memory or Redis Lua, reserved before enrich",
      },
      {
        id: "enrich",
        label: "Kubernetes Enrichment",
        detail: "Pod, owner, rollout, previous logs, events",
      },
      {
        id: "slack",
        label: "Slack Block Kit",
        detail: "One escaped message with action buttons",
      },
    ],
    repository: {
      href: "https://github.com/neha1301/alertbrief",
      label: "View on GitHub",
    },
  },
  {
    id: "k8s-node-insight",
    name: "Kubernetes Node Insight Tool",
    category: "Platform Engineering / SRE Tooling",
    summary:
      "A read-only Python CLI that inspects node health, capacity and workload state in one run, correlating kubelet events with node conditions to surface likely root causes.",
    problem:
      "A node can stay Ready after a kernel-level OOM, so the worst failures never trip an alert. The evidence sits in kubelet events, node conditions, capacity and workload state, while standard dashboards watch pod metrics rather than node internals. Triage means running five commands and still guessing whether the fault is the node or the app.",
    solution:
      "Built a single-file, read-only Python CLI that correlates node conditions, kubelet OOM events, capacity and workload state in one pass, then ranks the most likely root cause by severity. It diagnoses NotReady nodes and Ready-but-degraded ones, where the damage is invisible to a status check.",
    implementation: [
      "Single-file CLI using the official Kubernetes Python client with kubeconfig or in-cluster configuration and a configurable lookback window.",
      "Lists nodes and pods, reads node conditions, and inspects kubelet events for SystemOOM and other kubelet-level failures.",
      "Correlates evicted pods and OOMKilled containers with the node they ran on.",
      "Sorts nodes by severity and prints a per-node root-cause summary for NotReady and Ready-but-degraded nodes.",
      "Includes a Karpenter-aware capacity overview with instance type, capacity type and availability zone.",
    ],
    capabilities: [
      "SystemOOM and pod OOMKill detection",
      "Memory, disk and PID pressure checks",
      "Ready-but-degraded node diagnosis",
      "Priority-ranked root cause summary",
      "Karpenter-aware capacity overview",
    ],
    tradeoffs: [
      "The tool is deliberately read-only: it queries the Kubernetes API and reports likely causes without changing cluster state.",
      "It runs from a workstation or in-cluster using kubeconfig or in-cluster configuration; no agent or cluster-side component is installed.",
      "The default lookback is seven days, so older kubelet events require increasing the --days argument.",
    ],
    impact: {
      headline: "~70% less debugging time",
      description:
        "Cut node-level triage from a multi-command investigation to a single pass, reducing debugging time by approximately 70%.",
      detail: "Root cause identified in one run instead of five commands.",
    },
    stack: ["Python", "Kubernetes API", "Kubelet events", "Karpenter"],
    architecture: [
      {
        id: "cluster",
        label: "Kubernetes Cluster",
        detail: "Nodes, pods, kubelet events and workload state",
      },
      {
        id: "api",
        label: "Kubernetes API",
        detail: "Read-only access to node conditions and events",
      },
      {
        id: "collector",
        label: "Python Collector",
        detail: "Single file, no agent, no cluster changes",
      },
      {
        id: "correlate",
        label: "Signal Correlation",
        detail: "OOM, pressure, capacity and Karpenter signals by priority",
      },
      {
        id: "verdict",
        label: "Root Cause Summary",
        detail: "Ranked cause plus the pods it affects",
      },
    ],
    repository: {
      href: "https://github.com/neha1301/Kubernetes-Node-Insight-Tool",
      label: "View on GitHub",
    },
  },
];
