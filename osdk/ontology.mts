import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAttributionActor = defineObject({
  apiName: "AttributionActor",
  displayName: "Attribution Actor",
  pluralDisplayName: "Attribution Actors",
  description: "An entity (person, account, or host) under system-dynamics attribution monitoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    actorType: str(),
    suspicionLevel: dbl(),
    evidenceWeight: dbl(),
    coherenceScore: dbl(),
    exposureCost: dbl(),
    charterId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterRecord = defineObject({
  apiName: "CharterRecord",
  displayName: "Charter Record",
  pluralDisplayName: "Charter Records",
  description: "A governance charter mandating attribution activity for a scope of actors.",
  primaryKeyPropertyApiName: "charterId",
  titlePropertyApiName: "charterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    charterId: str(),
    charterTitle: str(),
    mandateScope: str(),
    issuedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceRecord = defineObject({
  apiName: "EvidenceRecord",
  displayName: "Evidence Record",
  pluralDisplayName: "Evidence Records",
  description: "A single piece of evidence contributing to the suspicion stock of an actor.",
  primaryKeyPropertyApiName: "evidenceId",
  titlePropertyApiName: "evidenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evidenceId: str(),
    sourceType: str(),
    weight: dbl(),
    decayRate: dbl(),
    recordedAt: ts(),
    isVerified: bool(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorVerdict = defineObject({
  apiName: "GovernorVerdict",
  displayName: "Governor Verdict",
  pluralDisplayName: "Governor Verdicts",
  description: "A judgment issued by the Governor lineage on an attribution actor.",
  primaryKeyPropertyApiName: "verdictId",
  titlePropertyApiName: "verdictId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verdictId: str(),
    verdictOutcome: str(),
    confidenceLevel: dbl(),
    rationale: str(),
    issuedAt: ts(),
    isFinal: bool(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTtpProfile = defineObject({
  apiName: "TtpProfile",
  displayName: "TTP Profile",
  pluralDisplayName: "TTP Profiles",
  description: "A known threat actor tactic-technique-procedure profile used for coherence matching.",
  primaryKeyPropertyApiName: "profileId",
  titlePropertyApiName: "profileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    profileId: str(),
    profileName: str(),
    techniqueCount: int(),
    lastUpdatedAt: ts(),
    isBaseline: bool(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuspicionStock = defineObject({
  apiName: "SuspicionStock",
  displayName: "Suspicion Stock",
  pluralDisplayName: "Suspicion Stocks",
  description: "A system-dynamics stock tracking the aggregate suspicion state of an actor over time.",
  primaryKeyPropertyApiName: "stockId",
  titlePropertyApiName: "stockId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stockId: str(),
    currentLevel: dbl(),
    inflowRate: dbl(),
    outflowRate: dbl(),
    snapshotAt: ts(),
    isThresholdBreached: bool(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorCharterLink = defineLink({
  apiName: "actorCharterLink",
  one: {
    object: objCharterRecord,
    metadata: {
      apiName: "mandatedActors",
      displayName: "mandatedActors",
      pluralDisplayName: "mandatedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttributionActor,
    metadata: {
      apiName: "governingCharter",
      displayName: "governingCharter",
      pluralDisplayName: "governingCharter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "charterId",
});

export const linkActorEvidenceLink = defineLink({
  apiName: "actorEvidenceLink",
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

export const linkActorVerdictLink = defineLink({
  apiName: "actorVerdictLink",
  one: {
    object: objAttributionActor,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorVerdict,
    metadata: {
      apiName: "judgedActor",
      displayName: "judgedActor",
      pluralDisplayName: "judgedActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorTtpLink = defineLink({
  apiName: "actorTtpLink",
  one: {
    object: objAttributionActor,
    metadata: {
      apiName: "matchedProfiles",
      displayName: "matchedProfiles",
      pluralDisplayName: "matchedProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTtpProfile,
    metadata: {
      apiName: "matchedActor",
      displayName: "matchedActor",
      pluralDisplayName: "matchedActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorStockLink = defineLink({
  apiName: "actorStockLink",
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
      apiName: "trackedActor",
      displayName: "trackedActor",
      pluralDisplayName: "trackedActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "oteintAttributionToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "oteintAttributionGovernedRecords",
      displayName: "oteintAttributionGovernedRecords",
      pluralDisplayName: "oteintAttributionGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttributionActor,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "oteintAttributionToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "oteintAttributionDomainItems",
      displayName: "oteintAttributionDomainItems",
      pluralDisplayName: "oteintAttributionDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttributionActor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateCharter = defineCreateObjectAction({
  objectType: objCharterRecord,
  apiName: "activate-charter",
  displayName: "Activate Charter",
  description: "Activates a charter record, enabling attribution monitoring for its mandated scope.",
  status: "active",
  parameterConfiguration: {
    charterId: reqStr(),
    charterTitle: reqStr(),
    mandateScope: reqStr(),
    issuedAt: reqTs(),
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
  description: "Records a new evidence item with initial weight and decay parameters.",
  status: "active",
  parameterConfiguration: {
    evidenceId: reqStr(),
    sourceType: reqStr(),
    weight: reqDbl(),
    decayRate: reqDbl(),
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
  description: "Issues a Governor judgment on an attribution actor with outcome and confidence.",
  status: "active",
  parameterConfiguration: {
    verdictId: reqStr(),
    verdictOutcome: reqStr(),
    confidenceLevel: reqDbl(),
    rationale: reqStr(),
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
  description: "Initiates coherence matching of an actor against a TTP profile.",
  status: "active",
  parameterConfiguration: {
    profileId: reqStr(),
    profileName: reqStr(),
    techniqueCount: reqInt(),
    lastUpdatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateSuspicionLevel = defineCreateObjectAction({
  objectType: objSuspicionStock,
  apiName: "update-suspicion-level",
  displayName: "Update Suspicion Level",
  description: "Applies inflow or outflow to the suspicion stock and recalculates the level.",
  status: "active",
  parameterConfiguration: {
    stockId: reqStr(),
    currentLevel: reqDbl(),
    inflowRate: reqDbl(),
    outflowRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
