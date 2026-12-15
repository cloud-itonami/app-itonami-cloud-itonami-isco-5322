import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveSafetyAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionCategory: {
      displayName: 'ActionCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvalTimestamp: {
      displayName: 'ApprovalTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    approverName: {
      displayName: 'ApproverName';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rejectionReason: {
      displayName: 'RejectionReason';
      multiplicity: false;
      nullable: true;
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
   * Record a human sign-off for a high or safety-critical robot action during a care visit.
   */
  export interface Params {
    readonly actionCategory: ActionParam.PrimitiveType<'string'>;

    readonly approvalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly approverName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rejectionReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a human sign-off for a high or safety-critical robot action during a care visit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveSafetyAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveSafetyAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a human sign-off for a high or safety-critical robot action during a care visit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} approvalTimestamp
 * @param {ActionParam.PrimitiveType<"string">} approverName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} [rejectionReason]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveSafetyAction extends ActionDefinition<approveSafetyAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveSafetyAction';
    description: 'Record a human sign-off for a high or safety-critical robot action during a care visit.';
    displayName: 'Approve Safety Action';
    modifiedEntities: {
      SafetyApproval: {
        created: true;
        modified: false;
      };
    };
    parameters: approveSafetyAction.ParamsDefinition;
    rid: 'ri.action.approve-safety-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-safety-action';

    signatures: approveSafetyAction.Signatures;
  };
  apiName: 'approveSafetyAction';
  type: 'action';
  unsanitizedApiName: 'approve-safety-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveSafetyAction: approveSafetyAction = {
  apiName: 'approveSafetyAction',
  type: 'action',
  unsanitizedApiName: 'approve-safety-action',
  osdkMetadata: $osdkMetadata,
};
