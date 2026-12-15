export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-atg" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.atgmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Atg" as const;
export const ONTOLOGY_DISPLAY_NAME = "Antigua & Barbuda Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service covering procurement registration, business/tax registration, and regulatory compliance in Antigua and Barbuda (ISO 3166 ATG)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/atg-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementRegistration": "entityId",
  "BusinessTaxRegistration": "entityId",
  "RegulatoryComplianceRule": "entityId",
  "MarketEntryPhase": "entityId",
  "ComplianceGovernorDirective": "entityId",
  "CultureFactRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "file-procurement-registration": {
    "objectType": "ProcurementRegistration",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "issue-governor-directive": {
    "objectType": "ComplianceGovernorDirective",
    "primaryKey": "entityId"
  },
  "review-compliance-rule": {
    "objectType": "RegulatoryComplianceRule",
    "primaryKey": "entityId"
  },
  "record-culture-fact": {
    "objectType": "CultureFactRecord",
    "primaryKey": "entityId"
  },
  "activate-tax-registration": {
    "objectType": "BusinessTaxRegistration",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
