import { StateMarriageRecords } from "@/types";

export const AK: StateMarriageRecords = {
  stateCode: "AK",
  stateName: "Alaska",
  recordStructure: "state",
  stateOffice: {
    name: "Alaska Bureau of Vital Statistics",
    address: "PO Box 110675, Juneau, AK 99811-0675",
    phone: "(907) 465-3391",
    website: "https://health.alaska.gov/dph/VitalStats/Pages/default.aspx",
    hours: "Monday–Friday 8:00 AM – 5:00 PM AKT",
    recordsFrom: 1913,
  },
  stateRequestMethods: {
    online: {
      url: "https://www.vitalchek.com/v/vital-records/alaska",
      provider: "vitalchek",
      fee: 30,
      additionalFee: 13.75,
    },
    mail: {
      address: "Bureau of Vital Statistics, PO Box 110675, Juneau, AK 99811-0675",
      processingTime: "4–6 weeks",
      fee: 30,
    },
    inPerson: {
      locations: "Bureau of Vital Statistics, 5441 Commercial Blvd, Juneau, AK 99801",
      processingTime: "Same day",
      fee: 30,
    },
  },
  countyInfo: {
    officeTitle: "Borough Clerk",
    notes: "Alaska uses boroughs instead of counties. Marriage certificates are filed with the state, not the borough.",
  },
  fees: {
    stateFee: 30,
    paymentMethods: ["credit card", "check", "money order"],
  },
  requirements: {
    primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"],
    eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"],
  },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protective order proceedings",
      howToClaim: "Fees are waived for petitioners seeking domestic violence protective orders. Contact the Bureau of Vital Statistics at (907) 465-3391.",
      citation: "Alaska Stat. § 18.66.100(b)",
    },
  ],
  noIdWorkaround: "Contact the Bureau of Vital Statistics at (907) 465-3391 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
