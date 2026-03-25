/** Core data types for the Marriage Certificate Navigator */

/** How a state handles marriage records — centralized, county-only, or mixed */
export type RecordStructure = "state" | "county" | "mixed";

export interface StateMarriageRecords {
  /** Two-letter state code */
  stateCode: string;
  /** Full state name */
  stateName: string;
  /** Whether records are at state, county, or mixed level */
  recordStructure: RecordStructure;
  /** State-level vital records office (if it handles marriage records) */
  stateOffice?: {
    name: string;
    address: string;
    phone: string;
    website: string;
    hours?: string;
    /** Earliest year for which the state office has records */
    recordsFrom?: number;
    /** Notes about what the state office can/cannot provide */
    notes?: string;
  };
  /** How to request a certified copy at the state level */
  stateRequestMethods?: {
    online?: {
      url: string;
      provider: "vitalchek" | "state" | "other";
      fee?: number;
      additionalFee?: number;
      notes?: string;
    };
    mail?: {
      address: string;
      processingTime: string;
      fee?: number;
      notes?: string;
    };
    inPerson?: {
      locations: string;
      processingTime: string;
      fee?: number;
      notes?: string;
    };
  };
  /** How to request from the county level */
  countyInfo: {
    /** Title of the county office that holds records (e.g., "County Clerk", "Recorder of Deeds") */
    officeTitle: string;
    /** URL to a directory of county clerks */
    directoryUrl?: string;
    /** General notes about the county process */
    notes?: string;
  };
  /** Fees for certified copies */
  fees: {
    /** Standard certified copy fee in dollars (state-level, if applicable) */
    stateFee?: number;
    /** Typical county fee range */
    countyFeeRange?: string;
    /** Accepted payment methods */
    paymentMethods: string[];
  };
  /** What ID/documents are required */
  requirements: {
    /** Primary acceptable IDs */
    primaryId: string[];
    /** Who can request */
    eligibleRequestors: string[];
    /** URL to a page listing acceptable IDs */
    acceptableIdUrl?: string;
    /** Additional requirements or notes */
    notes?: string;
  };
  /** Fee waiver information */
  feeWaivers: FeeWaiver[];
  /** URL to downloadable application form PDF */
  applicationFormUrl?: string;
  /** Any special notes or warnings for this state */
  specialNotes?: string[];
  /** Workarounds for people with no ID */
  noIdWorkaround?: string;
  /** ISO date when this data was last verified */
  lastVerified: string;
}

export interface FeeWaiver {
  /** Who qualifies */
  eligibility: string;
  /** How to claim it */
  howToClaim: string;
  /** Legal citation if available */
  citation?: string;
}

/** User's answers from the intake wizard */
export interface IntakeAnswers {
  /** State where the marriage took place */
  marriageState: string;
  /** County where the marriage took place (if known) */
  marriageCounty?: string;
  /** Zip code for county office lookup */
  zipCode?: string;
  /** Approximate year of marriage */
  marriageYear?: number;
  /** Whether the person has a government-issued photo ID */
  hasGovernmentId: boolean;
  /** Reason for needing the certificate */
  reason:
    | "name-change"
    | "passport"
    | "real-id"
    | "divorce"
    | "immigration"
    | "benefits"
    | "personal"
    | "other";
  /** Special circumstances that affect the process */
  circumstances: Circumstance[];
}

export type Circumstance =
  | "no-id"
  | "lost-certificate"
  | "married-abroad"
  | "multiple-marriages"
  | "divorced"
  | "same-sex-pre-2015"
  | "homeless"
  | "incarcerated"
  | "dont-know-county"
  | "none";

/** A county-level office that issues marriage certificates */
export interface CountyOffice {
  /** County name (e.g., "Los Angeles", "Harris") */
  county: string;
  /** Full office name (e.g., "Los Angeles County Registrar-Recorder/County Clerk") */
  name: string;
  /** Street address */
  address: string;
  /** Phone number */
  phone: string;
  /** Office website */
  website?: string;
  /** Office hours */
  hours?: string;
}

/** A step in the personalized action plan */
export interface ActionStep {
  /** Step number */
  order: number;
  /** Short title */
  title: string;
  /** Detailed instruction */
  description: string;
  /** Link to form, office, or resource */
  link?: { url: string; label: string };
  /** Secondary link */
  secondaryLink?: { url: string; label: string };
  /** Whether this step is critical / blocking */
  critical?: boolean;
  /** Tips or warnings */
  tips?: string[];
  /** Request method options — rendered as comparison cards */
  methodOptions?: RequestMethodOption[];
}

/** A request method option for the comparison cards */
export interface RequestMethodOption {
  method: "online" | "inPerson" | "mail";
  label: string;
  tag: string;
  cost: string;
  time: string;
  description: string;
  link?: { url: string; label: string };
  secondaryLink?: { url: string; label: string };
  tips?: string[];
  contact?: {
    name?: string;
    address?: string;
    phone?: string;
    hours?: string;
    website?: string;
  };
}
