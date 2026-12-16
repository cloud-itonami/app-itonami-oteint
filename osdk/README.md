<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-oteint — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-oteint-v1`
- **Display Name**: Otentosama Attribution Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `oteintAttributionToRepositoryAnchor` -> `gov.RepositoryAnchor`, `oteintAttributionToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AttributionActor` (PK: `entityId`) — An entity (person, account, or host) under system-dynamics attribution monitoring.
- `CharterRecord` (PK: `charterId`) — A governance charter mandating attribution activity for a scope of actors.
- `EvidenceRecord` (PK: `evidenceId`) — A single piece of evidence contributing to the suspicion stock of an actor.
- `GovernorVerdict` (PK: `verdictId`) — A judgment issued by the Governor lineage on an attribution actor.
- `TtpProfile` (PK: `profileId`) — A known threat actor tactic-technique-procedure profile used for coherence matching.
- `SuspicionStock` (PK: `stockId`) — A system-dynamics stock tracking the aggregate suspicion state of an actor over time.
