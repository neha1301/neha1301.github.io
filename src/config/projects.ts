/**
 * Open-source engineering projects.
 *
 * Main portfolio cards use concise previews; each project has a dedicated
 * detail page carrying the full engineering article. Content is limited to
 * claims verified against the project READMEs, source and the resume notes.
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
  description: string;
  capabilities: string[];
  stack: string[];
  overview: string[];
  problem: string;
  architecture: ProjectArchitectureNode[];
  implementation: string[];
  decisions: string[];
  usage: string[];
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
    description:
      "A Kubernetes-aware alert enrichment service that transforms raw Alertmanager notifications into actionable Slack messages with relevant diagnostic context, reducing manual investigation during incidents.",
    capabilities: [
      "Kubernetes pod diagnostics and previous-container logs.",
      "Rollout status and warning event collection.",
      "Incident-level alert deduplication.",
      "Context enrichment with timeout and failure handling.",
    ],
    stack: ["Python", "FastAPI", "Kubernetes API", "Redis", "Slack API", "Helm"],
    overview: [
      "This service sits between Alertmanager and Slack. It receives an Alertmanager v4 webhook, groups alerts by incident key, reserves a deduplication key, then queries the Kubernetes API for the context an on-call engineer would otherwise collect by hand. The result is one Slack Block Kit message with pod state, rollout state, previous-container logs, warning events and action links.",
      "The repository includes a Helm chart, a kind demo, sample Alertmanager configuration and a test suite of 75 passing tests with 91.34% branch coverage. Enrichment is bounded at 4 seconds so a partial message is delivered instead of a dropped alert.",
    ],
    problem:
      "A PodCrashLooping webhook gives you a pod name and a runbook link. The reason is scattered across the cluster: restart counts, rollout state, previous-container logs, node pressure and warning events. The first five minutes of every incident go into gathering context, while duplicate alerts about the same broken pod add noise. Alertmanager groups routes, but it does not debounce multiple alert names about the same incident or suppress a retry after a webhook timeout.",
    architecture: [
      {
        id: "alertmanager",
        label: "Alertmanager",
        detail: "Sends v4 webhook payloads with up to 10 alerts to POST /webhook/alertmanager.",
      },
      {
        id: "webhook",
        label: "FastAPI Webhook",
        detail: "Groups by cluster, namespace, pod, container and severity.",
      },
      {
        id: "dedupe",
        label: "Dedup Reservation",
        detail: "Memory or Redis Lua; duplicate requests return 202 suppressed.",
      },
      {
        id: "enrich",
        label: "Kubernetes Enrichment",
        detail: "Reads pod, owner, rollout, previous logs and events under a 4s budget.",
      },
      {
        id: "slack",
        label: "Slack Renderer",
        detail: "Escapes text, enforces limits, publishes to webhook or JSONL sink.",
      },
    ],
    implementation: [
      "FastAPI exposes /webhook/alertmanager, /healthz, /readyz, /metrics and /docs; configuration is validated at startup with pydantic-settings.",
      "The incident key is cluster, namespace, pod, container and severity. It is reserved before enrichment; a retry is suppressed, and a stale reservation from a crashed replica is reclaimed after a configured TTL.",
      "The official synchronous Kubernetes client runs in worker threads with a 1.5s hard per-call timeout, because the outer wait alone does not stop the worker thread.",
      "Enrichment reads pod status, restarts, node, owner and image tag, rollout state, previous-container logs and up to five warning events.",
      "When restartCount is greater than zero, logs are requested from the previous container first; if unavailable, the message falls back to current logs and states which source it used.",
      "Log handling strips ANSI colour codes, keeps continuation lines for stack traces, collapses repeated lines and caps output with MAX_ERROR_LINES.",
      "The Slack renderer enforces 50 blocks and 3k characters per block, emits buttons only for absolute http(s) URLs, escapes mrkdwn and balances code fences.",
      "Redis mode uses one atomic Lua script per reservation, so multiple replicas cannot both publish the same incident.",
    ],
    decisions: [
      "Dedup is reserved before enrichment so a retried webhook cannot publish a second Slack message. The cost is a reservation that must be reclaimed when a replica crashes; stale reservations are reclaimed after a configured TTL.",
      "Kubernetes calls are bounded by a 4s request budget with a 1.5s hard per-call timeout because the official client is synchronous. Partial context is always delivered rather than returning a 5xx that would make Alertmanager retry with no message reaching a human.",
      "In-memory dedup is the default because it is correct for one replica and needs no extra infrastructure. Redis with an atomic Lua reservation is opt-in for multiple replicas so two pods cannot claim the same incident key.",
      "Previous-container logs are fetched first after a restart because current logs usually show only startup. The fallback is reported in the message rather than silently mixing log sources.",
      "Slack limits and escaping are enforced in code because one invalid button URL or oversized block rejects the entire message.",
    ],
    usage: [
      "Local setup: run make install, then make check for ruff, mypy --strict and the covered test suite.",
      "Run locally with cp .env.example .env followed by .venv/bin/python -m alert_enrichment; SLACK_MODE=auto uses a webhook only when a URL is configured.",
      "Preview a message without touching dedup or Slack by POSTing to /webhook/alertmanager?dry_run=true with the sample payload in tests/testdata.",
      "Point Alertmanager at the service with a webhook receiver; the repo includes receiver config and Prometheus rules under deploy/alertmanager.",
      "Deploy with Helm: create an alert-enrichment-secrets secret containing SLACK_WEBHOOK_URL, then helm upgrade --install alert-enrichment deploy/helm/alert-enrichment -n alerting --create-namespace.",
      "For more than one replica, set dedup.backend=redis, supply REDIS_URL in the secret, raise replicaCount and enable the PodDisruptionBudget. The chart does not bundle Redis.",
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
    description:
      "A Kubernetes diagnostic tool that consolidates node health, resource utilization, workload distribution, and infrastructure pressure signals into a single troubleshooting workflow.",
    capabilities: [
      "Node health and resource utilization analysis.",
      "Memory, disk, and PID pressure detection.",
      "Workload distribution and pod diagnostics.",
      "Identification of unhealthy system components.",
    ],
    stack: ["Python", "Kubernetes API", "Kubernetes"],
    overview: [
      "This single-file Python CLI queries nodes, pods, kubelet events and optional metrics-server data, then prints a cluster summary, capacity overview and per-node diagnosis in one run. It correlates node conditions, OOM signals, evictions and workload state instead of requiring several separate kubectl commands.",
      "The tool is read-only and needs no agent. It loads an explicit kubeconfig, in-cluster configuration or the default kubeconfig, and makes no changes to the cluster.",
    ],
    problem:
      "A node can remain Ready after a kernel-level OOM, so the worst failures do not always surface through node status. The evidence sits in kubelet events, node conditions, capacity and workload state, while standard dashboards focus on pod metrics rather than node internals. Triage means correlating several signals by hand and still guessing whether the fault is the node, a system component or the application.",
    architecture: [
      {
        id: "cluster",
        label: "Kubernetes Cluster",
        detail: "Nodes, pods, kubelet events and optional metrics.k8s.io node metrics.",
      },
      {
        id: "api",
        label: "Kubernetes API",
        detail: "Read-only access to node conditions, events and pod state.",
      },
      {
        id: "collector",
        label: "Python Collector",
        detail: "Single file; groups pods by node and reads metrics when available.",
      },
      {
        id: "correlate",
        label: "Signal Correlation",
        detail: "Pressure, OOM, evictions, system pods and Karpenter lifecycle events.",
      },
      {
        id: "verdict",
        label: "Text Report",
        detail: "Cluster summary, capacity overview and per-node root-cause notes.",
      },
    ],
    implementation: [
      "The CLI uses the official Python Kubernetes client and loads an explicit kubeconfig, in-cluster configuration or the default kubeconfig.",
      "It lists nodes and pods, groups pods by spec.nodeName and reads node conditions including Ready, MemoryPressure, DiskPressure and PIDPressure.",
      "Kubelet events are inspected for SystemOOM, kubelet restarts, config errors, cgroup issues, eviction thresholds, runtime errors, network plugin errors and volume errors.",
      "Evicted pods and containers with lastState.terminated.reason=OOMKilled are correlated with their node and reported with namespace, resource requests and limits.",
      "When metrics-server is available, the tool reads metrics.k8s.io node metrics to calculate CPU and memory used percentages; when unavailable, it continues with allocatable capacity data.",
      "Karpenter-managed nodes are identified from labels, and termination reasons such as consolidation, drift and expiration are checked.",
      "Nodes are sorted by readiness, pressure, evictions and OOM signals, and NotReady nodes receive a priority-ranked root-cause summary.",
    ],
    decisions: [
      "The tool is deliberately read-only and single-file: it queries the Kubernetes API and prints findings without mutating cluster state or requiring an agent.",
      "It uses the official synchronous Kubernetes client with kubeconfig or in-cluster configuration, so it runs from a workstation or a pod without a controller.",
      "Metrics-server is optional. The CLI checks availability first and continues with capacity and event data when node metrics are unavailable.",
      "Root cause is priority-ranked from the signals present in the cluster — Karpenter actions, critical system pods, node pressure, OOM events and kubelet issues — so the output narrows triage instead of hiding evidence behind a single score.",
      "The default seven-day lookback is configurable with --days, allowing older kubelet events to be included when needed.",
    ],
    usage: [
      "Prerequisites: Python 3.8 or newer, access to a Kubernetes cluster, and a valid kubeconfig or in-cluster configuration.",
      "Install dependencies with pip install kubernetes tabulate.",
      "Run python node_inspector.py, optionally passing --kubeconfig PATH for a specific config and --days N for the event lookback window.",
      "The output includes a cluster insight summary, node capacity overview and per-node status, resources, stability, workloads and notes.",
      "No deployment is required; the script runs from the machine or pod where it is invoked.",
    ],
    repository: {
      href: "https://github.com/neha1301/Kubernetes-Node-Insight-Tool",
      label: "View on GitHub",
    },
  },
];
