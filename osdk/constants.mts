export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-3600-usa-awwa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-36-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.awwawaterutilityrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc3600UsaAw" as const;
export const ONTOLOGY_DISPLAY_NAME = "AWWA Water Utility Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for cataloging, governing, and auditing American Water Works Association (AWWA) industry rule and policy statements aligned to ISIC 3600 (water collection, treatment and supply)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/awwa-water-utility-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WaterUtilityRuleStatement": "entityId",
  "WaterUtilityStandard": "entityId",
  "ComplianceObligation": "entityId",
  "AuditLedgerEntry": "entityId",
  "WaterUtilityEntity": "entityId",
  "AssociationGovernancePolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-rule-statement": {
    "objectType": "WaterUtilityRuleStatement",
    "primaryKey": "entityId"
  },
  "derive-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "escalate-obligation-review": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "verify-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "certify-utility-entity": {
    "objectType": "WaterUtilityEntity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
