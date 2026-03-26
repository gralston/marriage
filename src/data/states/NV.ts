import { StateMarriageRecords } from "@/types";

export const NV: StateMarriageRecords = {
  stateCode: "NV",
  stateName: "Nevada",
  recordStructure: "county",
  stateOffice: {
    name: "Nevada Division of Public and Behavioral Health — Vital Records",
    address: "4150 Technology Way, Suite 104, Carson City, NV 89706",
    phone: "(775) 684-4242",
    website: "https://dpbh.nv.gov/Programs/VitalRecords/Vital_Records_-_Home/",
    hours: "Monday–Friday 8:00 AM – 4:00 PM PT",
    notes: "Nevada does not issue marriage certificates at the state level. Contact the County Recorder in the county where the marriage took place.",
  },
  countyInfo: {
    officeTitle: "County Recorder / County Clerk",
    notes: "Marriage certificates in Nevada are issued by the County Recorder. Clark County (Las Vegas) processes the most marriage certificates in the US — contact them at (702) 671-0500 or visit clarkcountynv.gov.",
  },
  fees: {
    countyFeeRange: "$10–$15",
    paymentMethods: ["credit card", "check", "money order", "cash"],
  },
  requirements: { primaryId: ["Valid driver's license or state ID", "US passport", "Military ID"], eligibleRequestors: ["Either spouse", "Legal representative", "Attorney"] },
  feeWaivers: [
    {
      eligibility: "Domestic violence victims needing records for temporary protective order proceedings",
      howToClaim: "Filing fees and costs are waived for petitioners seeking temporary protective orders for domestic violence. Contact the County Recorder or County Clerk.",
      citation: "NRS § 33.050",
    },
  ],
  specialNotes: [
    "Nevada marriage certificates are only available from the county — the state does not maintain marriage records.",
    "Clark County (Las Vegas) is the busiest marriage jurisdiction in the US. Visit clarkcountynv.gov/recorder or call (702) 671-0500.",
  ],
  noIdWorkaround: "Contact the County Recorder in the county where you were married to discuss alternative ID options.",
  lastVerified: "2025-03-01",
};
