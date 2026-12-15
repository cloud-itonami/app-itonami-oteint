import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-oteint under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAttributionActor = defineObject({
  apiName: "AttributionActor",
  displayName: "Attribution Actor",
  pluralDisplayName: "Attribution Actors",
  description: "An entity (person, account, or host) under attribution scrutiny by the Oteintosama activity loop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    actorType: str(),
    firstSeen: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuspicionStock = defineObject({
  apiName: "SuspicionStock",
  displayName: "Suspicion Stock",
  pluralDisplayName: "Suspicion Stocks",
  description: "Central stock representing accumulated suspicion for an actor, driven by inflow and decay flows.",
  primaryKeyPropertyApiName: "stockId",
  titlePropertyApiName: "stockId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stockId: str(),
    currentLevel: dbl(),
    inflowRate: dbl(),
    decayRate: dbl(),
    lastUpdated: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceRecord = defineObject({
  apiName: "EvidenceRecord",
  displayName: "Evidence Record",
  pluralDisplayName: "Evidence Records",
  description: "A weighted, decaying evidence fragment supporting attribution of an actor.",
  primaryKeyPropertyApiName: "evidenceId",
  titlePropertyApiName: "evidenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evidenceId: str(),
    sourceType: str(),
    weight: dbl(),
    halfLifeTicks: int(),
    capturedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTtpProfile = defineObject({
  apiName: "TtpProfile",
  displayName: "TTP Profile",
  pluralDisplayName: "TTP Profiles",
  description: "A known threat-actor behavior profile used for coherence matching against observed activity.",
  primaryKeyPropertyApiName: "profileId",
  titlePropertyApiName: "profileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    profileId: str(),
    profileName: str(),
    techniqueCount: int(),
    confidenceBand: str(),
    lastReviewed: ts(),
    evidenceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorVerdict = defineObject({
  apiName: "GovernorVerdict",
  displayName: "Governor Verdict",
  pluralDisplayName: "Governor Verdicts",
  description: "A judgment record produced by the separate Governor lineage; the sun observes, the governor judges.",
  primaryKeyPropertyApiName: "verdictId",
  titlePropertyApiName: "verdictId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verdictId: str(),
    verdictOutcome: str(),
    governorId: str(),
    issuedAt: ts(),
    isFinal: bool(),
    entityId: str(),
    charterId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterRecord = defineObject({
  apiName: "CharterRecord",
  displayName: "Charter Record",
  pluralDisplayName: "Charter Records",
  description: "A governance charter defining the scope, mandate, and constraints for an attribution operation.",
  primaryKeyPropertyApiName: "charterId",
  titlePropertyApiName: "charterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    charterId: str(),
    mandateScope: str(),
    maxTickBudget: int(),
    isActive: bool(),
    issuedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorSuspicionStock = defineLink({
  apiName: "actorSuspicionStock",
  one: {
    object: objAttributionActor,
    metadata: {
      apiName: "suspicionStocks",
      displayName: "suspicionStocks",
      pluralDisplayName: "suspicionStocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSuspicionStock,
    metadata: {
      apiName: "attributedActor",
      displayName: "attributedActor",
      pluralDisplayName: "attributedActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorEvidenceRecord = defineLink({
  apiName: "actorEvidenceRecord",
  one: {
    object: objAttributionActor,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceRecord,
    metadata: {
      apiName: "attributedActor",
      displayName: "attributedActor",
      pluralDisplayName: "attributedActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceTtpProfile = defineLink({
  apiName: "evidenceTtpProfile",
  one: {
    object: objEvidenceRecord,
    metadata: {
      apiName: "matchedTtpProfiles",
      displayName: "matchedTtpProfiles",
      pluralDisplayName: "matchedTtpProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTtpProfile,
    metadata: {
      apiName: "supportingEvidence",
      displayName: "supportingEvidence",
      pluralDisplayName: "supportingEvidence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "evidenceId",
});

export const linkActorGovernorVerdict = defineLink({
  apiName: "actorGovernorVerdict",
  one: {
    object: objAttributionActor,
    metadata: {
      apiName: "governorVerdicts",
      displayName: "governorVerdicts",
      pluralDisplayName: "governorVerdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorVerdict,
    metadata: {
      apiName: "attributedActor",
      displayName: "attributedActor",
      pluralDisplayName: "attributedActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCharterGovernorVerdict = defineLink({
  apiName: "charterGovernorVerdict",
  one: {
    object: objCharterRecord,
    metadata: {
      apiName: "governorVerdicts",
      displayName: "governorVerdicts",
      pluralDisplayName: "governorVerdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorVerdict,
    metadata: {
      apiName: "governingCharter",
      displayName: "governingCharter",
      pluralDisplayName: "governingCharter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "charterId",
});

export const actionUpdateSuspicionLevel = defineCreateObjectAction({
  objectType: objSuspicionStock,
  apiName: "update-suspicion-level",
  displayName: "Update Suspicion Level",
  description: "Recalculates the suspicion stock level by applying inflow and decay flows for the current tick.",
  status: "active",
  parameterConfiguration: {
    stockId: reqStr(),
    currentLevel: reqDbl(),
    inflowRate: reqDbl(),
    decayRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAddEvidenceRecord = defineCreateObjectAction({
  objectType: objEvidenceRecord,
  apiName: "add-evidence-record",
  displayName: "Add Evidence Record",
  description: "Appends a new weighted evidence fragment to the attribution record for an actor.",
  status: "active",
  parameterConfiguration: {
    evidenceId: reqStr(),
    sourceType: reqStr(),
    weight: reqDbl(),
    halfLifeTicks: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorVerdict = defineCreateObjectAction({
  objectType: objGovernorVerdict,
  apiName: "issue-governor-verdict",
  displayName: "Issue Governor Verdict",
  description: "Produces a governor judgment record based on accumulated stocks and evidence for an actor.",
  status: "active",
  parameterConfiguration: {
    verdictId: reqStr(),
    verdictOutcome: reqStr(),
    governorId: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateCharter = defineCreateObjectAction({
  objectType: objCharterRecord,
  apiName: "activate-charter",
  displayName: "Activate Charter",
  description: "Activates a governance charter to begin or resume an attribution simulation loop.",
  status: "active",
  parameterConfiguration: {
    charterId: reqStr(),
    mandateScope: reqStr(),
    maxTickBudget: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMatchTtpProfile = defineCreateObjectAction({
  objectType: objTtpProfile,
  apiName: "match-ttp-profile",
  displayName: "Match TTP Profile",
  description: "Evaluates coherence between observed actor activity and a known TTP profile.",
  status: "active",
  parameterConfiguration: {
    profileId: reqStr(),
    profileName: reqStr(),
    techniqueCount: reqInt(),
    confidenceBand: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
