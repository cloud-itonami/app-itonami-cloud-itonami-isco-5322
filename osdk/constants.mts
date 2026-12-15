export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5322" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-532-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.homebasedpersonalcare" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5322" as const;
export const ONTOLOGY_DISPLAY_NAME = "Home-Based Personal Care Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 5322 home-based personal care workers, modeling robot-assisted daily-living support under a governor-gated actor with safety-critical action approval." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/home-based-personal-care-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CareRecipient": "entityId",
  "CareWorker": "entityId",
  "AssistRobot": "entityId",
  "CareVisit": "entityId",
  "SafetyApproval": "entityId",
  "CareGovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-care-visit": {
    "objectType": "CareVisit",
    "primaryKey": "entityId"
  },
  "approve-safety-action": {
    "objectType": "SafetyApproval",
    "primaryKey": "entityId"
  },
  "update-robot-maintenance": {
    "objectType": "AssistRobot",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "CareGovernorPolicy",
    "primaryKey": "entityId"
  },
  "complete-care-visit": {
    "objectType": "CareVisit",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
