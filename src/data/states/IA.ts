import { StateMarriageRecords } from "@/types";

export const IA: StateMarriageRecords = {
  stateCode: "IA",
  stateName: "Iowa",
  recordStructure: "mixed",
  stateOffice: {
    name: "Iowa Department of Public Health — Bureau of Health Statistics",
    address: "321 E 12th St, Des Moines, IA 50319",
    phone: "(515) 281-4944",
    website: "https://idph.iowa.gov/health-statistics/vital-records",
    hours: "Monday–Friday 8:00 AM – 4:30 PM CT",
    recordsFrom: 1880,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/iowa", provider: "vitalchek", fee: 15, additionalFee: 13.75 },
    mail: { address: "Bureau of Health Statistics, 321 E 12th St, Des Moines, IA 50319", processingTime: "4–6 weeks", fee: 15 },
    inPerson: { locations: "Bureau of Health Statistics, 321 E 12th St, Des Moines, IA 50319", processingTime: "Same day", fee: 15 },
  },
  countyInfo: { officeTitle: "County Recorder", notes: "Marriage certificates can also be obtained from the County Recorder where the license was issued." },
  fees: { stateFee: 15, countyFeeRange: "$6–$15", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protective order proceedings",
      howToClaim: "Filing fees and costs are waived for petitioners seeking domestic abuse protective orders. Contact the County Recorder or Bureau of Health Statistics at (515) 281-4944.",
      citation: "Iowa Code § 236.3(3)",
    },
  ],
  noIdWorkaround: "Contact the Bureau of Health Statistics at (515) 281-4944 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
