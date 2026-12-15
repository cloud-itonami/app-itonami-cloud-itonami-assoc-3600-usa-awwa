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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-3600-usa-awwa under ADR-2608130100 and ADR-0093.",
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

export const objWaterUtilityRuleStatement = defineObject({
  apiName: "WaterUtilityRuleStatement",
  displayName: "Water Utility Rule Statement",
  pluralDisplayName: "Water Utility Rule Statements",
  description: "A single rule or policy statement published by AWWA governing water utility operations, compliance, or safety.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    title: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaterUtilityStandard = defineObject({
  apiName: "WaterUtilityStandard",
  displayName: "Water Utility Standard",
  pluralDisplayName: "Water Utility Standards",
  description: "An AWWA-published standard (e.g., ANSI/AWWA M-series) that groups multiple rule statements under a common technical scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    standardCode: str(),
    technicalScope: str(),
    publicationYear: int(),
    lastReviewedDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific obligation derived from one or more rule statements that a water utility entity must satisfy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    complianceStatus: str(),
    dueDate: ts(),
    severityScore: dbl(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record of a governance action or compliance event within the AWWA rule catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    actorId: str(),
    actionType: str(),
    checksumHash: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaterUtilityEntity = defineObject({
  apiName: "WaterUtilityEntity",
  displayName: "Water Utility Entity",
  pluralDisplayName: "Water Utility Entitys",
  description: "A water utility operator, municipality, or regulated entity subject to AWWA standards and compliance obligations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    utilityName: str(),
    jurisdictionCode: str(),
    populationServed: int(),
    annualRevenue: dbl(),
    certificationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationGovernancePolicy = defineObject({
  apiName: "AssociationGovernancePolicy",
  displayName: "Association Governance Policy",
  pluralDisplayName: "Association Governance Policys",
  description: "An AWWA-level governance policy that frames how rules, standards, and compliance obligations are managed across the catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyCode: str(),
    governorRole: str(),
    reviewFrequencyDays: int(),
    lastUpdatedDate: ts(),
    isPubliclyAccessible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStandardContainsRuleStatement = defineLink({
  apiName: "standardContainsRuleStatement",
  one: {
    object: objWaterUtilityStandard,
    metadata: {
      apiName: "ruleStatements",
      displayName: "ruleStatements",
      pluralDisplayName: "ruleStatements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterUtilityRuleStatement,
    metadata: {
      apiName: "parentStandard",
      displayName: "parentStandard",
      pluralDisplayName: "parentStandard",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleStatementDerivesObligation = defineLink({
  apiName: "ruleStatementDerivesObligation",
  one: {
    object: objWaterUtilityRuleStatement,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceRuleStatement",
      displayName: "sourceRuleStatement",
      pluralDisplayName: "sourceRuleStatement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObligationAssignedToUtilityEntity = defineLink({
  apiName: "obligationAssignedToUtilityEntity",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "assignedEntities",
      displayName: "assignedEntities",
      pluralDisplayName: "assignedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterUtilityEntity,
    metadata: {
      apiName: "obligationRecord",
      displayName: "obligationRecord",
      pluralDisplayName: "obligationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryRecordsAction = defineLink({
  apiName: "auditEntryRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedObligations",
      displayName: "auditedObligations",
      pluralDisplayName: "auditedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "auditRecord",
      displayName: "auditRecord",
      pluralDisplayName: "auditRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernancePolicyFramesStandard = defineLink({
  apiName: "governancePolicyFramesStandard",
  one: {
    object: objAssociationGovernancePolicy,
    metadata: {
      apiName: "governedStandards",
      displayName: "governedStandards",
      pluralDisplayName: "governedStandards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterUtilityStandard,
    metadata: {
      apiName: "framingPolicy",
      displayName: "framingPolicy",
      pluralDisplayName: "framingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishRuleStatement = defineCreateObjectAction({
  objectType: objWaterUtilityRuleStatement,
  apiName: "publish-rule-statement",
  displayName: "Publish Rule Statement",
  description: "Publishes a new or revised AWWA rule statement into the catalog and triggers an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    title: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeriveComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "derive-compliance-obligation",
  displayName: "Derive Compliance Obligation",
  description: "Creates a compliance obligation from a published rule statement and assigns it to a water utility entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    complianceStatus: reqStr(),
    dueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateObligationReview = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "escalate-obligation-review",
  displayName: "Escalate Obligation Review",
  description: "Escalates a compliance obligation to senior governance when severity score exceeds threshold or due date is approaching.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    complianceStatus: reqStr(),
    dueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "verify-audit-ledger-entry",
  displayName: "Verify Audit Ledger Entry",
  description: "Runs cryptographic integrity verification on an audit ledger entry and marks it as verified or flagged.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    actionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyUtilityEntity = defineCreateObjectAction({
  objectType: objWaterUtilityEntity,
  apiName: "certify-utility-entity",
  displayName: "Certify Utility Entity",
  description: "Updates the certification date and status for a water utility entity following a successful compliance audit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    utilityName: reqStr(),
    jurisdictionCode: reqStr(),
    populationServed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
