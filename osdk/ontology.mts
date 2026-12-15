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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2149 under ADR-2608130100 and ADR-0093.",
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

export const objEngineeringAnalysis = defineObject({
  apiName: "EngineeringAnalysis",
  displayName: "Engineering Analysis",
  pluralDisplayName: "Engineering Analysises",
  description: "A draft engineering analysis artifact produced by the advisor role for licensed engineer review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    analysisTitle: str(),
    analysisBody: str(),
    draftTimestamp: ts(),
    reviewStatus: str(),
    safetyFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngineeringOperation = defineObject({
  apiName: "EngineeringOperation",
  displayName: "Engineering Operation",
  pluralDisplayName: "Engineering Operations",
  description: "An operation in the closed vocabulary of permitted and forbidden ops for the general engineering actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationKeyword: str(),
    operationCategory: str(),
    requiresSignOff: bool(),
    invocationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyGovernanceCheck = defineObject({
  apiName: "SafetyGovernanceCheck",
  displayName: "Safety Governance Check",
  pluralDisplayName: "Safety Governance Checks",
  description: "An independent safety or compliance check applied by the governor role before an operation is allowed to proceed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkType: str(),
    checkResult: str(),
    checkTimestamp: ts(),
    violationDetail: str(),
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
  description: "An append-only record in the store capturing state transitions, operations, and governance outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventSequence: int(),
    eventType: str(),
    eventTimestamp: ts(),
    payloadHash: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProjectRegistration = defineObject({
  apiName: "ProjectRegistration",
  displayName: "Project Registration",
  pluralDisplayName: "Project Registrations",
  description: "A registered engineering project that the governor validates before allowing operations to proceed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    registrationDate: ts(),
    registrationStatus: str(),
    iscoCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngineerSignOff = defineObject({
  apiName: "EngineerSignOff",
  displayName: "Engineer Sign-Off",
  pluralDisplayName: "Engineer Sign-Offs",
  description: "A professional sign-off record issued by a licensed engineer for operations requiring certification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signOffTimestamp: ts(),
    signOffStatus: str(),
    licenseLevel: str(),
    scopeLimitations: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAnalysisBelongsToProject = defineLink({
  apiName: "analysisBelongsToProject",
  one: {
    object: objEngineeringAnalysis,
    metadata: {
      apiName: "projectRecord",
      displayName: "projectRecord",
      pluralDisplayName: "projectRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProjectRegistration,
    metadata: {
      apiName: "analysisRecords",
      displayName: "analysisRecords",
      pluralDisplayName: "analysisRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationRequiresSignOff = defineLink({
  apiName: "operationRequiresSignOff",
  one: {
    object: objEngineeringOperation,
    metadata: {
      apiName: "signOffRecord",
      displayName: "signOffRecord",
      pluralDisplayName: "signOffRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngineerSignOff,
    metadata: {
      apiName: "operationRecords",
      displayName: "operationRecords",
      pluralDisplayName: "operationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceCheckValidatesOperation = defineLink({
  apiName: "governanceCheckValidatesOperation",
  one: {
    object: objSafetyGovernanceCheck,
    metadata: {
      apiName: "validatedOperation",
      displayName: "validatedOperation",
      pluralDisplayName: "validatedOperation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngineeringOperation,
    metadata: {
      apiName: "governanceChecks",
      displayName: "governanceChecks",
      pluralDisplayName: "governanceChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryRecordsAnalysis = defineLink({
  apiName: "auditEntryRecordsAnalysis",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "analysisRecord",
      displayName: "analysisRecord",
      pluralDisplayName: "analysisRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngineeringAnalysis,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryCapturesGovernance = defineLink({
  apiName: "auditEntryCapturesGovernance",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governanceCheck",
      displayName: "governanceCheck",
      pluralDisplayName: "governanceCheck",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyGovernanceCheck,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDraftEngineeringAnalysis = defineCreateObjectAction({
  objectType: objEngineeringAnalysis,
  apiName: "draft-engineering-analysis",
  displayName: "Draft Engineering Analysis",
  description: "Creates a new draft engineering analysis artifact for review by a licensed engineer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    analysisTitle: reqStr(),
    analysisBody: reqStr(),
    draftTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyRisk = defineCreateObjectAction({
  objectType: objEngineeringAnalysis,
  apiName: "flag-safety-risk",
  displayName: "Flag Safety Risk",
  description: "Marks an engineering analysis as flagged for safety concern, triggering governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    analysisTitle: reqStr(),
    analysisBody: reqStr(),
    draftTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterEngineeringProject = defineCreateObjectAction({
  objectType: objProjectRegistration,
  apiName: "register-engineering-project",
  displayName: "Register Engineering Project",
  description: "Registers a new engineering project in the governor's validation scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    registrationDate: reqTs(),
    registrationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueEngineerSignOff = defineCreateObjectAction({
  objectType: objEngineerSignOff,
  apiName: "issue-engineer-sign-off",
  displayName: "Issue Engineer Sign-Off",
  description: "Records a professional sign-off by a licensed engineer for a permitted operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signOffTimestamp: reqTs(),
    signOffStatus: reqStr(),
    licenseLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the append-only audit ledger capturing state transitions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventSequence: reqInt(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernanceCheck = defineCreateObjectAction({
  objectType: objSafetyGovernanceCheck,
  apiName: "evaluate-governance-check",
  displayName: "Evaluate Governance Check",
  description: "Runs an independent safety or compliance check against a proposed operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkType: reqStr(),
    checkResult: reqStr(),
    checkTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
