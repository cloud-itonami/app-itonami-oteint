import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AttributionActor } from './AttributionActor.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SuspicionStock {
  export type PropertyKeys =
    | 'createdAt'
    | 'currentLevel'
    | 'decayRate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'inflowRate'
    | 'lastUpdated'
    | 'stockId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attributedActor: $SingleLinkAccessor<AttributionActor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentLevel'
     */
    readonly currentLevel: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecayRate'
     */
    readonly decayRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InflowRate'
     */
    readonly inflowRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StockId'
     */
    readonly stockId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SuspicionStock, SuspicionStock.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SuspicionStock.Props = keyof SuspicionStock.Props,
  > = $Osdk.Instance<SuspicionStock, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SuspicionStock.Props = keyof SuspicionStock.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SuspicionStock extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SuspicionStock';
  primaryKeyApiName: 'stockId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SuspicionStock.ObjectSet;
    props: SuspicionStock.Props;
    linksType: SuspicionStock.Links;
    strictProps: SuspicionStock.StrictProps;
    requiredProps: 'stockId';
    apiName: 'SuspicionStock';
    description: 'Central stock representing accumulated suspicion for an actor, driven by inflow and decay flows.';
    displayName: 'Suspicion Stock';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      attributedActor: $ObjectMetadata.Link<AttributionActor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stockId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentLevel'
       */
      currentLevel: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecayRate'
       */
      decayRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InflowRate'
       */
      inflowRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StockId'
       */
      stockId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SuspicionStock';
    status: 'ACTIVE';
    titleProperty: 'stockId';
    type: 'object';
    visibility: undefined;
  };
}

export const SuspicionStock = {
  type: 'object',
  apiName: 'SuspicionStock',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stockId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SuspicionStock',
  },
} satisfies SuspicionStock & { internalDoNotUseMetadata: { rid: string } } as SuspicionStock;
