import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateTaxRegistration {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorCode: {
      displayName: 'OperatorCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    taxIdNumber: {
      displayName: 'TaxIdNumber';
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
   * Sets isActive to true for a business/tax registration once all prerequisites are met.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorCode: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly taxIdNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isActive to true for a business/tax registration once all prerequisites are met.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateTaxRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateTaxRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isActive to true for a business/tax registration once all prerequisites are met.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} operatorCode
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} taxIdNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateTaxRegistration extends ActionDefinition<activateTaxRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateTaxRegistration';
    description: 'Sets isActive to true for a business/tax registration once all prerequisites are met.';
    displayName: 'Activate Tax Registration';
    modifiedEntities: {
      BusinessTaxRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: activateTaxRegistration.ParamsDefinition;
    rid: 'ri.action.activate-tax-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-tax-registration';

    signatures: activateTaxRegistration.Signatures;
  };
  apiName: 'activateTaxRegistration';
  type: 'action';
  unsanitizedApiName: 'activate-tax-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateTaxRegistration: activateTaxRegistration = {
  apiName: 'activateTaxRegistration',
  type: 'action',
  unsanitizedApiName: 'activate-tax-registration',
  osdkMetadata: $osdkMetadata,
};
