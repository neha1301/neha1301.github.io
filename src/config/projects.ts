/**
 * Open-source engineering projects.
 *
 * Content is limited to problem-focused portfolio copy and claims verified
 * against the project READMEs and source. Full technical documentation lives
 * in the repositories.
 */

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  capabilities: string[];
  stack: string[];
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
      "Raw Alertmanager pages omit the cluster context needed to act quickly. This service enriches alerts with pod state, rollout state, and previous-container logs, then delivers one deduplicated Slack message.",
    capabilities: [
      "Kubernetes pod diagnostics and previous-container logs.",
      "Rollout status and warning event collection.",
      "Incident-level alert deduplication.",
      "Context enrichment with timeout and failure handling.",
    ],
    stack: ["Python", "FastAPI", "Kubernetes API", "Redis", "Slack API", "Helm"],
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
      "Node failures often stay hidden behind a Ready status and scattered kubelet events. This read-only CLI brings node health, pressure signals, capacity, and workload diagnostics into one troubleshooting run.",
    capabilities: [
      "Node health and resource utilization analysis.",
      "Memory, disk, and PID pressure detection.",
      "Workload distribution and pod diagnostics.",
      "Identification of unhealthy system components.",
    ],
    stack: ["Python", "Kubernetes API"],
    repository: {
      href: "https://github.com/neha1301/Kubernetes-Node-Insight-Tool",
      label: "View on GitHub",
    },
  },
];
