import { StateMarriageRecords } from "@/types";

export const ME: StateMarriageRecords = {
  stateCode: "ME",
  stateName: "Maine",
  recordStructure: "mixed",
  stateOffice: {
    name: "Maine CDC — Vital Records",
    address: "11 State House Station, 220 Capitol St, Augusta, ME 04333-0011",
    phone: "(207) 287-3181",
    website: "https://www.maine.gov/dhhs/mecdc/public-health-systems/data-research/vital-records/",
    hours: "Monday–Friday 9:00 AM – 4:00 PM ET",
    recordsFrom: 1892,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/maine", provider: "vitalchek", fee: 15, additionalFee: 13.75 },
    mail: { address: "Vital Records, 11 State House Station, Augusta, ME 04333-0011", processingTime: "4–6 weeks", fee: 15 },
    inPerson: { locations: "Vital Records, 220 Capitol St, Augusta, ME 04333", processingTime: "Same day", fee: 15 },
  },
  countyInfo: { officeTitle: "Town Clerk", notes: "Maine uses towns rather than counties for vital records. Marriage certificates can also be obtained from the Town Clerk where the marriage took place." },
  fees: { stateFee: 15, countyFeeRange: "$10–$15", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protection from abuse order proceedings",
      howToClaim: "Filing fees and costs are waived for petitioners seeking protection from abuse orders. Contact the Town Clerk or Vital Records at (207) 287-3181.",
      citation: "19-A M.R.S. § 4007",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (207) 287-3181 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
