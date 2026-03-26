import { StateMarriageRecords } from "@/types";

export const DC: StateMarriageRecords = {
  stateCode: "DC",
  stateName: "District of Columbia",
  recordStructure: "state",
  stateOffice: {
    name: "DC Department of Health — Vital Records Division",
    address: "899 N Capitol St NE, Washington, DC 20002",
    phone: "(202) 442-9009",
    website: "https://dchealth.dc.gov/service/vital-records",
    hours: "Monday–Friday 8:30 AM – 3:30 PM ET",
    recordsFrom: 1811,
  },
  stateRequestMethods: {
    online: {
      url: "https://www.vitalchek.com/v/vital-records/district-of-columbia",
      provider: "vitalchek",
      fee: 18,
      additionalFee: 13.75,
    },
    mail: {
      address: "Vital Records Division, 899 N Capitol St NE, Washington, DC 20002",
      processingTime: "4–8 weeks",
      fee: 18,
    },
    inPerson: {
      locations: "Vital Records Division, 899 N Capitol St NE, Washington, DC 20002",
      processingTime: "Same day",
      fee: 18,
    },
  },
  countyInfo: {
    officeTitle: "DC Superior Court — Marriage Bureau",
    notes: "DC has no counties. Marriage licenses are issued by the DC Superior Court Marriage Bureau, but certified copies come from Vital Records.",
  },
  fees: {
    stateFee: 18,
    paymentMethods: ["credit card", "check", "money order"],
  },
  requirements: {
    primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"],
    eligibleRequestors: ["Either spouse", "Legal representative", "Immediate family member"],
  },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for civil protection order proceedings",
      howToClaim: "Filing fees and related costs are waived for petitioners seeking civil protection orders. Contact the Vital Records Division at (202) 442-9009.",
      citation: "D.C. Code § 16-1003(c)",
    },
    {
      eligibility: "Indigent individuals who cannot afford the fee",
      howToClaim: "File a petition to proceed in forma pauperis with the DC Superior Court. The court may waive fees for qualifying individuals.",
    },
  ],
  noIdWorkaround: "Contact the Vital Records Division at (202) 442-9009 to discuss alternative verification options.",
  lastVerified: "2025-03-01",
};
