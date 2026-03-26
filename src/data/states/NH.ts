import { StateMarriageRecords } from "@/types";

export const NH: StateMarriageRecords = {
  stateCode: "NH",
  stateName: "New Hampshire",
  recordStructure: "mixed",
  stateOffice: {
    name: "New Hampshire Division of Vital Records Administration",
    address: "71 S Fruit St, Concord, NH 03301",
    phone: "(603) 271-4650",
    website: "https://www.dhhs.nh.gov/programs-services/vital-records",
    hours: "Monday–Friday 8:30 AM – 4:00 PM ET",
    recordsFrom: 1640,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/new-hampshire", provider: "vitalchek", fee: 15, additionalFee: 13.75 },
    mail: { address: "Vital Records, 71 S Fruit St, Concord, NH 03301", processingTime: "4–6 weeks", fee: 15 },
    inPerson: { locations: "Vital Records, 71 S Fruit St, Concord, NH 03301", processingTime: "Same day", fee: 15 },
  },
  countyInfo: { officeTitle: "Town Clerk", notes: "Marriage certificates can also be obtained from the Town Clerk where the marriage took place." },
  fees: { stateFee: 15, countyFeeRange: "$10–$15", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protective order proceedings",
      howToClaim: "Filing fees are waived for petitioners seeking domestic violence protective orders. Contact the Town Clerk or Vital Records at (603) 271-4650.",
      citation: "RSA § 173-B:3",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (603) 271-4650 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
