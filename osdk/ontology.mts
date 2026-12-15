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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-5322 under ADR-2608130100 and ADR-0093.",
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

export const objCareRecipient = defineObject({
  apiName: "CareRecipient",
  displayName: "Care Recipient",
  pluralDisplayName: "Care Recipients",
  description: "An elderly or disabled individual receiving home-based personal care services.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    dateOfBirth: ts(),
    mobilityLevel: str(),
    careNeedsSummary: str(),
    isRegistered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareWorker = defineObject({
  apiName: "CareWorker",
  displayName: "Care Worker",
  pluralDisplayName: "Care Workers",
  description: "An independent home-based personal care worker (ISCO-08 5322) who performs daily-living tasks supported by a mobility/lifting-assist robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    iscoCode: str(),
    licenseNumber: str(),
    certificationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssistRobot = defineObject({
  apiName: "AssistRobot",
  displayName: "Assist Robot",
  pluralDisplayName: "Assist Robots",
  description: "A mobility and lifting-assist robot that supports daily-living tasks during home visits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelCode: str(),
    serialNumber: str(),
    lastMaintenanceDate: ts(),
    batteryLevel: dbl(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareVisit = defineObject({
  apiName: "CareVisit",
  displayName: "Care Visit",
  pluralDisplayName: "Care Visits",
  description: "A scheduled or completed home visit by a care worker supported by an assist robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledStart: ts(),
    actualStart: ts(),
    actualEnd: ts(),
    visitType: str(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyApproval = defineObject({
  apiName: "SafetyApproval",
  displayName: "Safety Approval",
  pluralDisplayName: "Safety Approvals",
  description: "A human sign-off record required for high or safety-critical robot actions such as lifting/transfer assist or bathing assist.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approverName: str(),
    approvalTimestamp: ts(),
    actionCategory: str(),
    isApproved: bool(),
    rejectionReason: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareGovernorPolicy = defineObject({
  apiName: "CareGovernorPolicy",
  displayName: "Care Governor Policy",
  pluralDisplayName: "Care Governor Policys",
  description: "A policy rule managed by the Home Care Governor that gates robot actions based on risk level and care context.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    riskLevel: str(),
    requiresHumanSignoff: bool(),
    effectiveDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedToCareWorker = defineLink({
  apiName: "assignedToCareWorker",
  one: {
    object: objCareRecipient,
    metadata: {
      apiName: "assignedWorkers",
      displayName: "assignedWorkers",
      pluralDisplayName: "assignedWorkers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareWorker,
    metadata: {
      apiName: "assignedRecipients",
      displayName: "assignedRecipients",
      pluralDisplayName: "assignedRecipients",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeployedRobot = defineLink({
  apiName: "deployedRobot",
  one: {
    object: objCareWorker,
    metadata: {
      apiName: "deployedRobots",
      displayName: "deployedRobots",
      pluralDisplayName: "deployedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssistRobot,
    metadata: {
      apiName: "deployingWorker",
      displayName: "deployingWorker",
      pluralDisplayName: "deployingWorker",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVisitForRecipient = defineLink({
  apiName: "visitForRecipient",
  one: {
    object: objCareVisit,
    metadata: {
      apiName: "visits",
      displayName: "visits",
      pluralDisplayName: "visits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareRecipient,
    metadata: {
      apiName: "visitRecipient",
      displayName: "visitRecipient",
      pluralDisplayName: "visitRecipient",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedAction = defineLink({
  apiName: "governedAction",
  one: {
    object: objCareVisit,
    metadata: {
      apiName: "governedVisits",
      displayName: "governedVisits",
      pluralDisplayName: "governedVisits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareGovernorPolicy,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApprovalForVisit = defineLink({
  apiName: "approvalForVisit",
  one: {
    object: objSafetyApproval,
    metadata: {
      apiName: "approvals",
      displayName: "approvals",
      pluralDisplayName: "approvals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareVisit,
    metadata: {
      apiName: "approvedVisit",
      displayName: "approvedVisit",
      pluralDisplayName: "approvedVisit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionScheduleCareVisit = defineCreateObjectAction({
  objectType: objCareVisit,
  apiName: "schedule-care-visit",
  displayName: "Schedule Care Visit",
  description: "Create a new scheduled care visit linking a care worker, recipient, and robot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledStart: reqTs(),
    actualStart: reqTs(),
    actualEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSafetyAction = defineCreateObjectAction({
  objectType: objSafetyApproval,
  apiName: "approve-safety-action",
  displayName: "Approve Safety Action",
  description: "Record a human sign-off for a high or safety-critical robot action during a care visit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approverName: reqStr(),
    approvalTimestamp: reqTs(),
    actionCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateRobotMaintenance = defineCreateObjectAction({
  objectType: objAssistRobot,
  apiName: "update-robot-maintenance",
  displayName: "Update Robot Maintenance",
  description: "Log a maintenance event for an assist robot and update its operational status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelCode: reqStr(),
    serialNumber: reqStr(),
    lastMaintenanceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objCareGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Activate or deactivate a governor policy rule that gates robot actions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    riskLevel: reqStr(),
    requiresHumanSignoff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteCareVisit = defineCreateObjectAction({
  objectType: objCareVisit,
  apiName: "complete-care-visit",
  displayName: "Complete Care Visit",
  description: "Mark a care visit as completed and record actual start and end times.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledStart: reqTs(),
    actualStart: reqTs(),
    actualEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
