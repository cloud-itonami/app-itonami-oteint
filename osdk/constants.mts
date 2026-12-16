export const REPO_FULL_NAME = "cloud-itonami/app-itonami-oteint" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-oteint-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.oteintattribution" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOteint" as const;
export const ONTOLOGY_DISPLAY_NAME = "Otentosama Attribution Ontology" as const;
export const ONTOLOGY_SUMMARY = "System-dynamics ontology for cybercrime actor attribution where the sun observes and records while a separate Governor lineage judges." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "oteintAttributionToRepositoryAnchor",
    "fromObject": "AttributionActor",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "oteintAttributionToCanonicalParent",
    "fromObject": "AttributionActor",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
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
  "CharterRecord": "charterId",
  "EvidenceRecord": "evidenceId",
  "GovernorVerdict": "verdictId",
  "TtpProfile": "profileId",
  "SuspicionStock": "stockId"
} as const;
export const ACTION_BINDINGS = {
  "activate-charter": {
    "objectType": "CharterRecord",
    "primaryKey": "charterId"
  },
  "add-evidence-record": {
    "objectType": "EvidenceRecord",
    "primaryKey": "evidenceId"
  },
  "issue-governor-verdict": {
    "objectType": "GovernorVerdict",
    "primaryKey": "verdictId"
  },
  "match-ttp-profile": {
    "objectType": "TtpProfile",
    "primaryKey": "profileId"
  },
  "update-suspicion-level": {
    "objectType": "SuspicionStock",
    "primaryKey": "stockId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
