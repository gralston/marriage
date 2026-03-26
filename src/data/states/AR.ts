import { StateMarriageRecords } from "@/types";

export const AR: StateMarriageRecords = {
  stateCode: "AR",
  stateName: "Arkansas",
  recordStructure: "mixed",
  stateOffice: {
    name: "Arkansas Department of Health — Vital Records",
    address: "4815 W Markham St, Slot 44, Little Rock, AR 72205",
    phone: "(501) 661-2336",
    website: "https://www.healthy.arkansas.gov/programs-services/topics/certificates-background",
    hours: "Monday–Friday 8:00 AM – 4:30 PM CT",
    recordsFrom: 1917,
  },
  stateRequestMethods: {
    online: {
      url: "https://www.vitalchek.com/v/vital-records/arkansas",
      provider: "vitalchek",
      fee: 10,
      additionalFee: 13.75,
    },
    mail: {
      address: "Vital Records, 4815 W Markham St, Slot 44, Little Rock, AR 72205",
      processingTime: "4–6 weeks",
      fee: 10,
    },
    inPerson: {
      locations: "Vital Records, 4815 W Markham St, Little Rock, AR 72205",
      processingTime: "Same day",
      fee: 10,
    },
  },
  countyInfo: {
    officeTitle: "County Clerk",
    notes: "Marriage certificates can also be obtained from the County Clerk in the county where the marriage license was issued.",
  },
  fees: {
    stateFee: 10,
    countyFeeRange: "$5–$10",
    paymentMethods: ["credit card", "check", "money order"],
  },
  requirements: {
    primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"],
    eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"],
  },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for orders of protection",
      howToClaim: "Filing fees and related costs are waived for petitioners seeking orders of protection. Contact the County Clerk or Vital Records at (501) 661-2336.",
      citation: "Ark. Code Ann. § 9-15-204",
    },
  ],
  noIdWorkaround: "Contact Vital Records at (501) 661-2336 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
