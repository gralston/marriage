import { StateMarriageRecords } from "@/types";

export const CO: StateMarriageRecords = {
  stateCode: "CO",
  stateName: "Colorado",
  recordStructure: "mixed",
  stateOffice: {
    name: "Colorado Department of Public Health and Environment — Vital Records",
    address: "4300 Cherry Creek Dr S, HSVRD-VS-A1, Denver, CO 80246",
    phone: "(303) 692-2200",
    website: "https://cdphe.colorado.gov/vitalrecords",
    hours: "Monday–Friday 8:00 AM – 5:00 PM MT",
    recordsFrom: 1900,
  },
  stateRequestMethods: {
    online: {
      url: "https://www.vitalchek.com/v/vital-records/colorado",
      provider: "vitalchek",
      fee: 17,
      additionalFee: 13.75,
    },
    mail: {
      address: "Vital Records Section, 4300 Cherry Creek Dr S, HSVRD-VS-A1, Denver, CO 80246",
      processingTime: "3–5 weeks",
      fee: 17,
    },
    inPerson: {
      locations: "Vital Records, 4300 Cherry Creek Dr S, Denver, CO 80246",
      processingTime: "Same day",
      fee: 17,
    },
  },
  countyInfo: {
    officeTitle: "County Clerk and Recorder",
    notes: "Marriage certificates can also be obtained from the County Clerk and Recorder in the county where the marriage license was issued.",
  },
  fees: {
    stateFee: 17,
    countyFeeRange: "$10–$20",
    paymentMethods: ["credit card", "check", "money order"],
  },
  requirements: {
    primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"],
    eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"],
  },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for civil protection order proceedings",
      howToClaim: "Fees are waived for petitioners in civil protection order cases. Contact the County Clerk and Recorder or Vital Records at (303) 692-2200.",
      citation: "C.R.S. § 13-14-105",
    },
    {
      eligibility: "Indigent individuals who cannot afford the fee",
      howToClaim: "File a motion to waive fees based on financial hardship. The court may waive record fees for qualifying individuals.",
    },
  ],
  specialNotes: [
    "Colorado allows self-solemnization — couples can marry without an officiant.",
  ],
  noIdWorkaround: "Contact Vital Records at (303) 692-2200 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
