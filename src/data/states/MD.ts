import { StateMarriageRecords } from "@/types";

export const MD: StateMarriageRecords = {
  stateCode: "MD",
  stateName: "Maryland",
  recordStructure: "mixed",
  stateOffice: {
    name: "Maryland Division of Vital Records",
    address: "PO Box 68760, Baltimore, MD 21215-0036",
    phone: "(410) 764-3038",
    website: "https://health.maryland.gov/vsa/Pages/marriage.aspx",
    hours: "Monday–Friday 8:00 AM – 4:00 PM ET",
    recordsFrom: 1950,
  },
  stateRequestMethods: {
    online: { url: "https://www.vitalchek.com/v/vital-records/maryland", provider: "vitalchek", fee: 10, additionalFee: 13.75 },
    mail: { address: "Division of Vital Records, PO Box 68760, Baltimore, MD 21215-0036", processingTime: "4–8 weeks", fee: 10 },
    inPerson: { locations: "Division of Vital Records, 6764-B Reisterstown Rd, Baltimore, MD 21215", processingTime: "Same day", fee: 10 },
  },
  countyInfo: { officeTitle: "Clerk of the Circuit Court", notes: "Marriage certificates can also be obtained from the Clerk of the Circuit Court in the county (or Baltimore City) where the license was issued." },
  fees: { stateFee: 10, countyFeeRange: "$5–$10", paymentMethods: ["credit card", "check", "money order"] },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"] },
  feeWaivers: [
    {
      eligibility: "Indigent individuals who cannot afford the fee",
      howToClaim: "Submit a written request explaining financial hardship. Include proof of public assistance (SNAP, Medicaid, TANF) if available.",
      citation: "Md. Code Ann., Health-Gen. § 4-215(d)",
    },
    {
      eligibility: "Domestic violence victims needing records for protective orders",
      howToClaim: "Provide documentation such as a protective order or letter from a domestic violence program. Contact the Division of Vital Records at (410) 764-3038.",
      citation: "Md. Code Ann., Health-Gen. § 4-215",
    },
  ],
  noIdWorkaround: "Contact the Division of Vital Records at (410) 764-3038 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
