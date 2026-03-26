import { StateMarriageRecords } from "@/types";

export const OR: StateMarriageRecords = {
  stateCode: "OR",
  stateName: "Oregon",
  recordStructure: "mixed",
  stateOffice: {
    name: "Oregon Health Authority — Center for Health Statistics",
    address: "PO Box 14050, Portland, OR 97293-0050",
    phone: "(971) 673-1190",
    website: "https://www.oregon.gov/oha/PH/BIRTHDEATHCERTIFICATES/Pages/index.aspx",
    hours: "Monday–Friday 8:00 AM – 5:00 PM PT",
    recordsFrom: 1906,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/oregon", provider: "vitalchek", fee: 20, additionalFee: 13.75 },
    mail: { address: "Center for Health Statistics, PO Box 14050, Portland, OR 97293-0050", processingTime: "4–6 weeks", fee: 20 },
    inPerson: { locations: "Center for Health Statistics, 800 NE Oregon St, Suite 205, Portland, OR 97232", processingTime: "Same day", fee: 20 },
  },
  countyInfo: { officeTitle: "County Clerk", notes: "Marriage certificates can also be obtained from the County Clerk in the county where the license was issued." },
  fees: { stateFee: 20, countyFeeRange: "$10–$20", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for Family Abuse Prevention Act (FAPA) restraining order proceedings",
      howToClaim: "Filing fees and related costs are waived for petitioners seeking FAPA restraining orders. Contact the County Clerk or the Center for Health Statistics at (971) 673-1190.",
      citation: "ORS § 107.718",
    },
    {
      eligibility: "Homeless individuals",
      howToClaim: "Contact the Center for Health Statistics at (971) 673-1190 to request a fee waiver. A letter from a shelter or social services provider may be required.",
    },
  ],
  noIdWorkaround: "Contact the Center for Health Statistics at (971) 673-1190 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
