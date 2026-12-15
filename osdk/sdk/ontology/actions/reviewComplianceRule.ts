import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviewComplianceRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    lastReviewed: {
      displayName: 'LastReviewed';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ruleCategory: {
      displayName: 'RuleCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    statuteReference: {
      displayName: 'StatuteReference';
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
   * Updates the lastReviewed timestamp and optionally adjusts severity after statutory review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastReviewed?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ruleCategory: ActionParam.PrimitiveType<'string'>;

    readonly severity: ActionParam.PrimitiveType<'integer'>;

    readonly statuteReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the lastReviewed timestamp and optionally adjusts severity after statutory review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviewComplianceRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviewComplianceRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the lastReviewed timestamp and optionally adjusts severity after statutory review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewed]
 * @param {ActionParam.PrimitiveType<"string">} ruleCategory
 * @param {ActionParam.PrimitiveType<"integer">} severity
 * @param {ActionParam.PrimitiveType<"string">} statuteReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviewComplianceRule extends ActionDefinition<reviewComplianceRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewComplianceRule';
    description: 'Updates the lastReviewed timestamp and optionally adjusts severity after statutory review.';
    displayName: 'Review Compliance Rule';
    modifiedEntities: {
      RegulatoryComplianceRule: {
        created: true;
        modified: false;
      };
    };
    parameters: reviewComplianceRule.ParamsDefinition;
    rid: 'ri.action.review-compliance-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'review-compliance-rule';

    signatures: reviewComplianceRule.Signatures;
  };
  apiName: 'reviewComplianceRule';
  type: 'action';
  unsanitizedApiName: 'review-compliance-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviewComplianceRule: reviewComplianceRule = {
  apiName: 'reviewComplianceRule',
  type: 'action',
  unsanitizedApiName: 'review-compliance-rule',
  osdkMetadata: $osdkMetadata,
};
