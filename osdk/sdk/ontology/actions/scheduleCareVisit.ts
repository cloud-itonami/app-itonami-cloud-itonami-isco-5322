import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleCareVisit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualEnd: {
      displayName: 'ActualEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    actualStart: {
      displayName: 'ActualStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
    visitType: {
      displayName: 'VisitType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Create a new scheduled care visit linking a care worker, recipient, and robot.
   */
  export interface Params {
    readonly actualEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly actualStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visitType?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new scheduled care visit linking a care worker, recipient, and robot.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleCareVisit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleCareVisit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new scheduled care visit linking a care worker, recipient, and robot.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} actualEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} actualStart
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [visitType]
 */
export interface scheduleCareVisit extends ActionDefinition<scheduleCareVisit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleCareVisit';
    description: 'Create a new scheduled care visit linking a care worker, recipient, and robot.';
    displayName: 'Schedule Care Visit';
    modifiedEntities: {
      CareVisit: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleCareVisit.ParamsDefinition;
    rid: 'ri.action.schedule-care-visit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-care-visit';

    signatures: scheduleCareVisit.Signatures;
  };
  apiName: 'scheduleCareVisit';
  type: 'action';
  unsanitizedApiName: 'schedule-care-visit';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleCareVisit: scheduleCareVisit = {
  apiName: 'scheduleCareVisit',
  type: 'action',
  unsanitizedApiName: 'schedule-care-visit',
  osdkMetadata: $osdkMetadata,
};
