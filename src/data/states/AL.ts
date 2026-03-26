import { StateMarriageRecords } from "@/types";

export const AL: StateMarriageRecords = {
  stateCode: "AL",
  stateName: "Alabama",
  recordStructure: "mixed",
  stateOffice: {
    name: "Alabama Center for Health Statistics",
    address: "PO Box 5625, Montgomery, AL 36103-5625",
    phone: "(334) 206-5418",
    website: "https://www.alabamapublichealth.gov/vitalrecords/marriage-certificates.html",
    hours: "Monday–Friday 8:00 AM – 5:00 PM CT",
    recordsFrom: 1936,
  },
  stateRequestMethods: {
    online: {
      url: "https://www.vitalchek.com/v/vital-records/alabama",
      provider: "vitalchek",
      fee: 15,
      additionalFee: 13.75,
    },
    mail: {
      address: "Center for Health Statistics, PO Box 5625, Montgomery, AL 36103-5625",
      processingTime: "4–6 weeks",
      fee: 15,
    },
    inPerson: {
      locations: "Center for Health Statistics, 201 Monroe St, Montgomery, AL 36104",
      processingTime: "Same day",
      fee: 15,
    },
  },
  countyInfo: {
    officeTitle: "Probate Judge",
    notes: "Alabama marriage licenses are issued by the Probate Judge's office in each county. As of August 2019, Alabama no longer requires a ceremony — couples submit a marriage certificate form to the Probate Judge.",
  },
  fees: {
    stateFee: 15,
    countyFeeRange: "$5–$15",
    paymentMethods: ["credit card", "check", "money order"],
  },
  requirements: {
    primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"],
    eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member", "Attorney"],
  },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for protection order proceedings",
      howToClaim: "Filing fees and costs are waived for petitioners seeking Protection from Abuse orders. Contact the Probate Judge's office.",
      citation: "Ala. Code § 30-5-5",
    },
  ],
  specialNotes: [
    "Since August 29, 2019, Alabama no longer requires a wedding ceremony. Couples complete and submit a marriage certificate form to the county Probate Judge.",
  ],
  noIdWorkaround: "Contact the Center for Health Statistics at (334) 206-5418 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
