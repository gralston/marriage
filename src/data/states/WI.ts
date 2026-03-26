import { StateMarriageRecords } from "@/types";

export const WI: StateMarriageRecords = {
  stateCode: "WI",
  stateName: "Wisconsin",
  recordStructure: "mixed",
  stateOffice: {
    name: "Wisconsin Department of Health Services — Vital Records",
    address: "PO Box 309, Madison, WI 53701-0309",
    phone: "(608) 266-1371",
    website: "https://www.dhs.wisconsin.gov/vitalrecords/index.htm",
    hours: "Monday–Friday 7:45 AM – 4:30 PM CT",
    recordsFrom: 1836,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/wisconsin", provider: "vitalchek", fee: 20, additionalFee: 13.75 },
    mail: { address: "Vital Records, PO Box 309, Madison, WI 53701-0309", processingTime: "4–6 weeks", fee: 20 },
    inPerson: { locations: "Vital Records, 1 W Wilson St, Room 158, Madison, WI 53703", processingTime: "Same day", fee: 20 },
  },
  countyInfo: { officeTitle: "Register of Deeds", notes: "Marriage certificates can also be obtained from the Register of Deeds in the county where the license was issued." },
  fees: { stateFee: 20, countyFeeRange: "$10–$20", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for restraining order or injunction proceedings",
      howToClaim: "Fees are waived for petitioners seeking a domestic abuse restraining order or injunction. Contact the Register of Deeds or Vital Records at (608) 266-1371.",
      citation: "Wis. Stat. § 813.12(3)",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (608) 266-1371 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
