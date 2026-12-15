export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2149" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-214-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.genengisco2149" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2149" as const;
export const ONTOLOGY_DISPLAY_NAME = "General Engineering Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Closed-loop state-machine ontology for ISCO-08 code 2149 engineering professionals, governing advisor proposals, permitted/forbidden operations, governor safety checks, and append-only audit records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/geneng-isco-2149-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EngineeringAnalysis": "entityId",
  "EngineeringOperation": "entityId",
  "SafetyGovernanceCheck": "entityId",
  "AuditLedgerEntry": "entityId",
  "ProjectRegistration": "entityId",
  "EngineerSignOff": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "draft-engineering-analysis": {
    "objectType": "EngineeringAnalysis",
    "primaryKey": "entityId"
  },
  "flag-safety-risk": {
    "objectType": "EngineeringAnalysis",
    "primaryKey": "entityId"
  },
  "register-engineering-project": {
    "objectType": "ProjectRegistration",
    "primaryKey": "entityId"
  },
  "issue-engineer-sign-off": {
    "objectType": "EngineerSignOff",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "evaluate-governance-check": {
    "objectType": "SafetyGovernanceCheck",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
