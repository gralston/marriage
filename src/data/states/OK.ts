import { StateMarriageRecords } from "@/types";

export const OK: StateMarriageRecords = {
  stateCode: "OK",
  stateName: "Oklahoma",
  recordStructure: "mixed",
  stateOffice: {
    name: "Oklahoma State Department of Health — Vital Records",
    address: "PO Box 53551, Oklahoma City, OK 73152",
    phone: "(405) 426-8600",
    website: "https://oklahoma.gov/health/birth-and-death-certificates.html",
    hours: "Monday–Friday 8:00 AM – 5:00 PM CT",
    recordsFrom: 1890,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/oklahoma", provider: "vitalchek", fee: 15, additionalFee: 13.75 },
    mail: { address: "Vital Records, PO Box 53551, Oklahoma City, OK 73152", processingTime: "4–6 weeks", fee: 15 },
    inPerson: { locations: "Vital Records, 1000 NE 10th St, Oklahoma City, OK 73117", processingTime: "Same day", fee: 15 },
  },
  countyInfo: { officeTitle: "Court Clerk", notes: "Marriage certificates can also be obtained from the Court Clerk in the county where the license was issued." },
  fees: { stateFee: 15, countyFeeRange: "$5–$15", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protective order proceedings",
      howToClaim: "Filing fees and costs are waived for petitioners seeking Victim Protective Orders. Contact the Court Clerk or Vital Records at (405) 426-8600.",
      citation: "22 Okl. St. § 60.2",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (405) 426-8600 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
