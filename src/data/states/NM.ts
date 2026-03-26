import { StateMarriageRecords } from "@/types";

export const NM: StateMarriageRecords = {
  stateCode: "NM",
  stateName: "New Mexico",
  recordStructure: "county",
  stateOffice: {
    name: "New Mexico Vital Records and Health Statistics",
    address: "PO Box 26110, Santa Fe, NM 87502",
    phone: "(505) 827-0121",
    website: "https://www.nmhealth.org/about/erd/bvrhs/vrp/",
    hours: "Monday–Friday 8:00 AM – 5:00 PM MT",
    notes: "New Mexico does not issue marriage certificates at the state level. Contact the County Clerk in the county where the marriage took place.",
  },
  countyInfo: {
    officeTitle: "County Clerk",
    notes: "Marriage certificates in New Mexico are issued exclusively by the County Clerk in the county where the license was obtained.",
  },
  fees: { countyFeeRange: "$5–$15", paymentMethods: ["credit card", "check", "money order", "cash"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Attorney"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for order of protection proceedings",
      howToClaim: "Filing fees and costs are waived for petitioners seeking orders of protection. Contact the County Clerk.",
      citation: "NMSA § 40-13-4",
    },
  ],
  specialNotes: ["New Mexico marriage certificates are only available from the county Clerk's office — the state does not maintain marriage records."],
  noIdWorkaround: "Contact the County Clerk in the county where you were married to discuss alternative ID options.",
  lastVerified: "2025-03-01",
};
