import { StateMarriageRecords } from "@/types";

export const VT: StateMarriageRecords = {
  stateCode: "VT",
  stateName: "Vermont",
  recordStructure: "mixed",
  stateOffice: {
    name: "Vermont Department of Health — Vital Records",
    address: "PO Box 70, Burlington, VT 05402",
    phone: "(802) 863-7275",
    website: "https://www.healthvermont.gov/vital-records",
    hours: "Monday–Friday 7:45 AM – 4:30 PM ET",
    recordsFrom: 1857,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/vermont", provider: "vitalchek", fee: 10, additionalFee: 13.75 },
    mail: { address: "Vital Records, PO Box 70, Burlington, VT 05402", processingTime: "4–6 weeks", fee: 10 },
    inPerson: { locations: "Vital Records, 108 Cherry St, Burlington, VT 05401", processingTime: "Same day", fee: 10 },
  },
  countyInfo: { officeTitle: "Town Clerk", notes: "Marriage certificates can also be obtained from the Town Clerk where the marriage took place. Vermont was the first state to establish civil unions (2000)." },
  fees: { stateFee: 10, countyFeeRange: "$10", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for abuse prevention order proceedings",
      howToClaim: "Filing fees are waived for petitioners seeking relief from abuse orders. Contact the Town Clerk or Vital Records at (802) 863-7275.",
      citation: "15 V.S.A. § 1103",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (802) 863-7275 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
