import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateSuspicionLevel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentLevel: {
      displayName: 'CurrentLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    decayRate: {
      displayName: 'DecayRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inflowRate: {
      displayName: 'InflowRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    stockId: {
      displayName: 'StockId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Recalculates the suspicion stock level by applying inflow and decay flows for the current tick.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentLevel: ActionParam.PrimitiveType<'double'>;

    readonly decayRate: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inflowRate: ActionParam.PrimitiveType<'double'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly stockId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates the suspicion stock level by applying inflow and decay flows for the current tick.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateSuspicionLevel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateSuspicionLevel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculates the suspicion stock level by applying inflow and decay flows for the current tick.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentLevel
 * @param {ActionParam.PrimitiveType<"double">} decayRate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} inflowRate
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} stockId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateSuspicionLevel extends ActionDefinition<updateSuspicionLevel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateSuspicionLevel';
    description: 'Recalculates the suspicion stock level by applying inflow and decay flows for the current tick.';
    displayName: 'Update Suspicion Level';
    modifiedEntities: {
      SuspicionStock: {
        created: true;
        modified: false;
      };
    };
    parameters: updateSuspicionLevel.ParamsDefinition;
    rid: 'ri.action.update-suspicion-level';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-suspicion-level';

    signatures: updateSuspicionLevel.Signatures;
  };
  apiName: 'updateSuspicionLevel';
  type: 'action';
  unsanitizedApiName: 'update-suspicion-level';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateSuspicionLevel: updateSuspicionLevel = {
  apiName: 'updateSuspicionLevel',
  type: 'action',
  unsanitizedApiName: 'update-suspicion-level',
  osdkMetadata: $osdkMetadata,
};
