import { StateMarriageRecords } from "@/types";

export const CT: StateMarriageRecords = {
  stateCode: "CT",
  stateName: "Connecticut",
  recordStructure: "mixed",
  stateOffice: {
    name: "Connecticut Department of Public Health — Vital Records",
    address: "410 Capitol Ave, MS #11VRS, Hartford, CT 06134",
    phone: "(860) 509-7897",
    website: "https://portal.ct.gov/DPH/Vital-Records/Vital-Records",
    hours: "Monday–Friday 8:30 AM – 4:30 PM ET",
    recordsFrom: 1897,
  },
  stateRequestMethods: {
    online: {
      url: "https://www.vitalchek.com/v/vital-records/connecticut",
      provider: "vitalchek",
      fee: 20,
      additionalFee: 13.75,
    },
    mail: {
      address: "Vital Records, 410 Capitol Ave, MS #11VRS, Hartford, CT 06134",
      processingTime: "4–6 weeks",
      fee: 20,
    },
    inPerson: {
      locations: "Vital Records, 410 Capitol Ave, Hartford, CT 06134",
      processingTime: "Same day",
      fee: 20,
    },
  },
  countyInfo: {
    officeTitle: "Town Clerk",
    notes: "Connecticut uses towns rather than counties for vital records. Marriage certificates can also be obtained from the Town Clerk where the marriage license was issued.",
  },
  fees: {
    stateFee: 20,
    countyFeeRange: "$10–$20",
    paymentMethods: ["credit card", "check", "money order"],
  },
  requirements: {
    primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"],
    eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"],
  },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for restraining order proceedings",
      howToClaim: "Fees may be waived for applicants seeking family violence restraining orders. Contact the Town Clerk or Vital Records at (860) 509-7897.",
      citation: "Conn. Gen. Stat. § 46b-15",
    },
    {
      eligibility: "Indigent individuals who cannot afford the fee",
      howToClaim: "File an application for a fee waiver with the court demonstrating financial hardship. Proof of public assistance may be required.",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (860) 509-7897 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
