import { StateMarriageRecords } from "@/types";

export const ID: StateMarriageRecords = {
  stateCode: "ID",
  stateName: "Idaho",
  recordStructure: "county",
  stateOffice: {
    name: "Idaho Bureau of Vital Records and Health Statistics",
    address: "PO Box 83720, Boise, ID 83720-0036",
    phone: "(208) 334-5988",
    website: "https://healthandwelfare.idaho.gov/services-programs/vital-records",
    hours: "Monday–Friday 8:00 AM – 5:00 PM MT",
    notes: "Idaho does not issue marriage certificates at the state level. Contact the County Recorder in the county where the marriage license was issued.",
  },
  countyInfo: {
    officeTitle: "County Recorder",
    notes: "Marriage certificates in Idaho are issued exclusively by the County Recorder in the county where the license was obtained.",
  },
  fees: {
    countyFeeRange: "$5–$15",
    paymentMethods: ["credit card", "check", "money order", "cash"],
  },
  requirements: {
    primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"],
    eligibleRequestors: ["Either spouse", "Legal representative", "Attorney"],
  },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protection order proceedings",
      howToClaim: "Court filing fees and related costs may be waived for petitioners seeking domestic violence protection orders. Contact the County Recorder.",
      citation: "Idaho Code § 39-6306",
    },
  ],
  specialNotes: [
    "Idaho marriage certificates are only available from the county Recorder's office — the state does not maintain marriage records.",
  ],
  noIdWorkaround: "Contact the County Recorder in the county where you were married to discuss alternative ID options.",
  lastVerified: "2025-03-01",
};
