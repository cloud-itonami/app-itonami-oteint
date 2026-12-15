export const REPO_FULL_NAME = "cloud-itonami/app-itonami-oteint" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-oteint-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.oteintattribution" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOteint" as const;
export const ONTOLOGY_DISPLAY_NAME = "Otentosama Attribution Ontology" as const;
export const ONTOLOGY_SUMMARY = "System-dynamics ontology for cybercrime actor attribution via stocks, flows, and governor-verdict loops, modeled on the Oteintosama (おてんとさま) all-seeing-sun activity loop." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/oteint-attribution-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AttributionActor": "entityId",
  "SuspicionStock": "stockId",
  "EvidenceRecord": "evidenceId",
  "TtpProfile": "profileId",
  "GovernorVerdict": "verdictId",
  "CharterRecord": "charterId"
} as const;
export const ACTION_BINDINGS = {
  "update-suspicion-level": {
    "objectType": "SuspicionStock",
    "primaryKey": "stockId"
  },
  "add-evidence-record": {
    "objectType": "EvidenceRecord",
    "primaryKey": "evidenceId"
  },
  "issue-governor-verdict": {
    "objectType": "GovernorVerdict",
    "primaryKey": "verdictId"
  },
  "activate-charter": {
    "objectType": "CharterRecord",
    "primaryKey": "charterId"
  },
  "match-ttp-profile": {
    "objectType": "TtpProfile",
    "primaryKey": "profileId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
