/**
 * Certifications.
 *
 * Badge assets and issue dates were verified against the public Credly
 * credentials linked below. Full credential evidence stays on Credly.
 */

export interface Certification {
  id: string;
  name: string;
  shortName: string;
  issuer: string;
  issueDate: string;
  badge: string;
  href: string;
  hrefLabel: string;
}

export const certifications: Certification[] = [
  {
    id: "cka",
    name: "Certified Kubernetes Administrator",
    shortName: "CKA",
    issuer: "The Linux Foundation",
    issueDate: "May 2026",
    badge: "/certifications/cka.png",
    href: "https://www.credly.com/badges/4e34fd34-6b0f-4e5f-ae82-7c296f10ccd1",
    hrefLabel: "Verify Credential",
  },
  {
    id: "pca",
    name: "Prometheus Certified Associate",
    shortName: "PCA",
    issuer: "The Linux Foundation",
    issueDate: "August 2026",
    badge: "/certifications/pca.png",
    href: "https://www.credly.com/badges/42c070f7-827d-4fb5-b1a9-3bd24320c8c3",
    hrefLabel: "Verify Credential",
  },
];
