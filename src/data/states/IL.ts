import { StateMarriageRecords } from "@/types";

export const IL: StateMarriageRecords = {
  stateCode: "IL",
  stateName: "Illinois",
  recordStructure: "mixed",
  stateOffice: {
    name: "Illinois Department of Public Health — Division of Vital Records",
    address: "925 E Ridgely Ave, Springfield, IL 62702",
    phone: "(217) 782-6553",
    website: "https://dph.illinois.gov/topics-services/birth-death-other-records/marriage-divorce.html",
    hours: "Monday–Friday 8:00 AM – 4:00 PM CT",
    recordsFrom: 1962,
  },
  stateRequestMethods: {
    online: {
      url: "https://www.vitalchek.com/v/vital-records/illinois",
      provider: "vitalchek",
      fee: 10,
      additionalFee: 13.75,
    },
    mail: {
      address: "Division of Vital Records, 925 E Ridgely Ave, Springfield, IL 62702",
      processingTime: "4–6 weeks",
      fee: 10,
    },
    inPerson: {
      locations: "Division of Vital Records, 925 E Ridgely Ave, Springfield, IL 62702",
      processingTime: "Same day",
      fee: 10,
    },
  },
  countyInfo: {
    officeTitle: "County Clerk",
    notes: "Marriage certificates can also be obtained from the County Clerk in the county where the marriage license was issued. For Cook County (Chicago), contact the Cook County Clerk at (312) 603-5656.",
  },
  fees: {
    stateFee: 10,
    countyFeeRange: "$5–$12",
    paymentMethods: ["credit card", "check", "money order"],
  },
  requirements: {
    primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"],
    eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"],
  },
  feeWaivers: [],
  specialNotes: [
    "For marriages before 1962, contact the County Clerk in the county where the license was issued.",
    "Cook County (Chicago) marriages: contact the Cook County Clerk at (312) 603-5656.",
  ],
  noIdWorkaround: "Contact Vital Records at (217) 782-6553 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
