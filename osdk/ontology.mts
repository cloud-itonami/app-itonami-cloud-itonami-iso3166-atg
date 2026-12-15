import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-atg under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProcurementRegistration = defineObject({
  apiName: "ProcurementRegistration",
  displayName: "Procurement Registration",
  pluralDisplayName: "Procurement Registrations",
  description: "A registration record filed with the Antigua and Barbuda Procurement Board under the Procurement Administration Act 2011 (No. 16 of 2011).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorCode: str(),
    registrationDate: ts(),
    status: str(),
    procurementUnitRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessTaxRegistration = defineObject({
  apiName: "BusinessTaxRegistration",
  displayName: "Business & Tax Registration",
  pluralDisplayName: "Business & Tax Registrations",
  description: "A local business and tax registration record required for operating in Antigua and Barbuda.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorCode: str(),
    taxIdNumber: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryComplianceRule = defineObject({
  apiName: "RegulatoryComplianceRule",
  displayName: "Regulatory Compliance Rule",
  pluralDisplayName: "Regulatory Compliance Rules",
  description: "A compliance rule derived from Antigua and Barbuda statutes (e.g. Procurement Administration Act 2011) that governs market-entry requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteReference: str(),
    ruleCategory: str(),
    severity: int(),
    lastReviewed: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A phase in the market-entry workflow as defined in src/marketentry/phase.kotoba, tracking operator progression through compliance milestones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorCode: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorDirective = defineObject({
  apiName: "ComplianceGovernorDirective",
  displayName: "Compliance Governor Directive",
  pluralDisplayName: "Compliance Governor Directives",
  description: "A directive issued by the Market-Entry Compliance Governor (src/marketentry/governor.kotoba) to guide or constrain operator behavior.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorCode: str(),
    directiveType: str(),
    issuedAt: ts(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureFactRecord = defineObject({
  apiName: "CultureFactRecord",
  displayName: "Culture Fact Record",
  pluralDisplayName: "Culture Fact Records",
  description: "A cultural or contextual fact about Antigua and Barbuda as maintained in src/culture/facts.kotoba and data/culture-tx.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factCategory: str(),
    factText: str(),
    sourceConfidence: dbl(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorProcurementRegistrations = defineLink({
  apiName: "operatorProcurementRegistrations",
  one: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "phaseRecords",
      displayName: "phaseRecords",
      pluralDisplayName: "phaseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "registrationRecord",
      displayName: "registrationRecord",
      pluralDisplayName: "registrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseComplianceRules = defineLink({
  apiName: "phaseComplianceRules",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryComplianceRule,
    metadata: {
      apiName: "phaseRecord",
      displayName: "phaseRecord",
      pluralDisplayName: "phaseRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDirectivesForOperator = defineLink({
  apiName: "governorDirectivesForOperator",
  one: {
    object: objComplianceGovernorDirective,
    metadata: {
      apiName: "taxRegistrationRecords",
      displayName: "taxRegistrationRecords",
      pluralDisplayName: "taxRegistrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessTaxRegistration,
    metadata: {
      apiName: "directiveRecord",
      displayName: "directiveRecord",
      pluralDisplayName: "directiveRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCultureFactsInformRules = defineLink({
  apiName: "cultureFactsInformRules",
  one: {
    object: objCultureFactRecord,
    metadata: {
      apiName: "informedRules",
      displayName: "informedRules",
      pluralDisplayName: "informedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryComplianceRule,
    metadata: {
      apiName: "sourceFactRecord",
      displayName: "sourceFactRecord",
      pluralDisplayName: "sourceFactRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementRegistrationTaxLinks = defineLink({
  apiName: "procurementRegistrationTaxLinks",
  one: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "taxRegistrationRecords",
      displayName: "taxRegistrationRecords",
      pluralDisplayName: "taxRegistrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessTaxRegistration,
    metadata: {
      apiName: "procurementRegistrationRecord",
      displayName: "procurementRegistrationRecord",
      pluralDisplayName: "procurementRegistrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFileProcurementRegistration = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "file-procurement-registration",
  displayName: "File Procurement Registration",
  description: "Creates or updates a procurement registration record with the Procurement Board for the given operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorCode: reqStr(),
    registrationDate: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Marks the current phase as completed and initiates the next phase in the market-entry workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorCode: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorDirective = defineCreateObjectAction({
  objectType: objComplianceGovernorDirective,
  apiName: "issue-governor-directive",
  displayName: "Issue Compliance Governor Directive",
  description: "Issues a new directive from the Market-Entry Compliance Governor to constrain or guide operator behavior.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorCode: reqStr(),
    directiveType: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviewComplianceRule = defineCreateObjectAction({
  objectType: objRegulatoryComplianceRule,
  apiName: "review-compliance-rule",
  displayName: "Review Compliance Rule",
  description: "Updates the lastReviewed timestamp and optionally adjusts severity after statutory review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    statuteReference: reqStr(),
    ruleCategory: reqStr(),
    severity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCultureFact = defineCreateObjectAction({
  objectType: objCultureFactRecord,
  apiName: "record-culture-fact",
  displayName: "Record Culture Fact",
  description: "Appends a new cultural or contextual fact about Antigua and Barbuda to the knowledge base.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factCategory: reqStr(),
    factText: reqStr(),
    sourceConfidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateTaxRegistration = defineCreateObjectAction({
  objectType: objBusinessTaxRegistration,
  apiName: "activate-tax-registration",
  displayName: "Activate Tax Registration",
  description: "Sets isActive to true for a business/tax registration once all prerequisites are met.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorCode: reqStr(),
    taxIdNumber: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
