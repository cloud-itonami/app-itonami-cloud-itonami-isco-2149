import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagSafetyRisk {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    analysisBody: {
      displayName: 'AnalysisBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    analysisTitle: {
      displayName: 'AnalysisTitle';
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
    draftTimestamp: {
      displayName: 'DraftTimestamp';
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
    reviewStatus: {
      displayName: 'ReviewStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    safetyFlagged: {
      displayName: 'SafetyFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Marks an engineering analysis as flagged for safety concern, triggering governor review.
   */
  export interface Params {
    readonly analysisBody: ActionParam.PrimitiveType<'string'>;

    readonly analysisTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reviewStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly safetyFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an engineering analysis as flagged for safety concern, triggering governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagSafetyRisk.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagSafetyRisk.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an engineering analysis as flagged for safety concern, triggering governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} analysisBody
 * @param {ActionParam.PrimitiveType<"string">} analysisTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} draftTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [reviewStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} [safetyFlagged]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagSafetyRisk extends ActionDefinition<flagSafetyRisk.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagSafetyRisk';
    description: 'Marks an engineering analysis as flagged for safety concern, triggering governor review.';
    displayName: 'Flag Safety Risk';
    modifiedEntities: {
      EngineeringAnalysis: {
        created: true;
        modified: false;
      };
    };
    parameters: flagSafetyRisk.ParamsDefinition;
    rid: 'ri.action.flag-safety-risk';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-safety-risk';

    signatures: flagSafetyRisk.Signatures;
  };
  apiName: 'flagSafetyRisk';
  type: 'action';
  unsanitizedApiName: 'flag-safety-risk';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagSafetyRisk: flagSafetyRisk = {
  apiName: 'flagSafetyRisk',
  type: 'action',
  unsanitizedApiName: 'flag-safety-risk',
  osdkMetadata: $osdkMetadata,
};
