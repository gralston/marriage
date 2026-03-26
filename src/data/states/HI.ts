import { StateMarriageRecords } from "@/types";

export const HI: StateMarriageRecords = {
  stateCode: "HI",
  stateName: "Hawaii",
  recordStructure: "state",
  stateOffice: {
    name: "Hawaii Department of Health — Vital Records",
    address: "PO Box 3378, Honolulu, HI 96801",
    phone: "(808) 586-4533",
    website: "https://health.hawaii.gov/vitalrecords/",
    hours: "Monday–Friday 7:45 AM – 2:30 PM HST",
    recordsFrom: 1842,
  },
  stateRequestMethods: {
    online: {
      url: "https://www.vitalchek.com/v/vital-records/hawaii",
      provider: "vitalchek",
      fee: 10,
      additionalFee: 13.75,
    },
    mail: {
      address: "Vital Records Section, PO Box 3378, Honolulu, HI 96801",
      processingTime: "4–8 weeks",
      fee: 10,
    },
    inPerson: {
      locations: "Vital Records, 1250 Punchbowl St, Room 103, Honolulu, HI 96813",
      processingTime: "Same day",
      fee: 10,
    },
  },
  countyInfo: {
    officeTitle: "Marriage License Agent",
    notes: "Marriage licenses are issued by the DOH Marriage License Agents on each island, but certified copies are obtained from the state DOH.",
  },
  fees: {
    stateFee: 10,
    paymentMethods: ["credit card", "check", "money order"],
  },
  requirements: {
    primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"],
    eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"],
  },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protective order proceedings",
      howToClaim: "Fees may be waived for petitioners seeking temporary restraining orders for protection. Contact the DOH Vital Records at (808) 586-4533.",
      citation: "HRS § 586-3",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (808) 586-4533 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
