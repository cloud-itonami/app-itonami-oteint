import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateCharter {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    charterId: {
      displayName: 'CharterId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    mandateScope: {
      displayName: 'MandateScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maxTickBudget: {
      displayName: 'MaxTickBudget';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Activates a governance charter to begin or resume an attribution simulation loop.
   */
  export interface Params {
    readonly charterId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly mandateScope: ActionParam.PrimitiveType<'string'>;

    readonly maxTickBudget: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a governance charter to begin or resume an attribution simulation loop.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateCharter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateCharter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a governance charter to begin or resume an attribution simulation loop.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} charterId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"string">} mandateScope
 * @param {ActionParam.PrimitiveType<"integer">} maxTickBudget
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateCharter extends ActionDefinition<activateCharter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateCharter';
    description: 'Activates a governance charter to begin or resume an attribution simulation loop.';
    displayName: 'Activate Charter';
    modifiedEntities: {
      CharterRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: activateCharter.ParamsDefinition;
    rid: 'ri.action.activate-charter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-charter';

    signatures: activateCharter.Signatures;
  };
  apiName: 'activateCharter';
  type: 'action';
  unsanitizedApiName: 'activate-charter';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateCharter: activateCharter = {
  apiName: 'activateCharter',
  type: 'action',
  unsanitizedApiName: 'activate-charter',
  osdkMetadata: $osdkMetadata,
};
