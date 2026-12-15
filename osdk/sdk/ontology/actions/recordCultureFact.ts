import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCultureFact {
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
    factCategory: {
      displayName: 'FactCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factText: {
      displayName: 'FactText';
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
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceConfidence: {
      displayName: 'SourceConfidence';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Appends a new cultural or contextual fact about Antigua and Barbuda to the knowledge base.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factCategory: ActionParam.PrimitiveType<'string'>;

    readonly factText: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceConfidence: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new cultural or contextual fact about Antigua and Barbuda to the knowledge base.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCultureFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCultureFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new cultural or contextual fact about Antigua and Barbuda to the knowledge base.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factCategory
 * @param {ActionParam.PrimitiveType<"string">} factText
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"double">} sourceConfidence
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCultureFact extends ActionDefinition<recordCultureFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCultureFact';
    description: 'Appends a new cultural or contextual fact about Antigua and Barbuda to the knowledge base.';
    displayName: 'Record Culture Fact';
    modifiedEntities: {
      CultureFactRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCultureFact.ParamsDefinition;
    rid: 'ri.action.record-culture-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-culture-fact';

    signatures: recordCultureFact.Signatures;
  };
  apiName: 'recordCultureFact';
  type: 'action';
  unsanitizedApiName: 'record-culture-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCultureFact: recordCultureFact = {
  apiName: 'recordCultureFact',
  type: 'action',
  unsanitizedApiName: 'record-culture-fact',
  osdkMetadata: $osdkMetadata,
};
