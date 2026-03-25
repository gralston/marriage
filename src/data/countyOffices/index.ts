import { CountyOffice } from "@/types";
import { AZ_COUNTIES } from "./AZ";
import { CA_COUNTIES } from "./CA";
import { CT_COUNTIES } from "./CT";
import { DC_COUNTIES } from "./DC";
import { DE_COUNTIES } from "./DE";
import { FL_COUNTIES } from "./FL";
import { GA_COUNTIES } from "./GA";
import { HI_COUNTIES } from "./HI";
import { IL_COUNTIES } from "./IL";
import { NC_COUNTIES } from "./NC";
import { NH_COUNTIES } from "./NH";
import { NJ_COUNTIES } from "./NJ";
import { NV_COUNTIES } from "./NV";
import { NY_COUNTIES } from "./NY";
import { OH_COUNTIES } from "./OH";
import { PA_COUNTIES } from "./PA";
import { RI_COUNTIES } from "./RI";
import { TX_COUNTIES } from "./TX";
import { WA_COUNTIES } from "./WA";

const countyData: Record<string, CountyOffice[]> = {
  AZ: AZ_COUNTIES,
  CA: CA_COUNTIES,
  CT: CT_COUNTIES,
  DC: DC_COUNTIES,
  DE: DE_COUNTIES,
  FL: FL_COUNTIES,
  GA: GA_COUNTIES,
  HI: HI_COUNTIES,
  IL: IL_COUNTIES,
  NC: NC_COUNTIES,
  NH: NH_COUNTIES,
  NJ: NJ_COUNTIES,
  NV: NV_COUNTIES,
  NY: NY_COUNTIES,
  OH: OH_COUNTIES,
  PA: PA_COUNTIES,
  RI: RI_COUNTIES,
  TX: TX_COUNTIES,
  WA: WA_COUNTIES,
};

/**
 * Get all county offices for a state.
 */
export function getCountyOffices(stateCode: string): CountyOffice[] {
  return countyData[stateCode] || [];
}

/**
 * Find a county office by county name.
 */
export function findCountyOffice(
  stateCode: string,
  countyName: string
): CountyOffice | undefined {
  const offices = countyData[stateCode];
  if (!offices) return undefined;

  // Try exact match first, then case-insensitive
  return (
    offices.find((o) => o.county === countyName) ||
    offices.find(
      (o) => o.county.toLowerCase() === countyName.toLowerCase()
    )
  );
}

/**
 * Check if we have county office data for a state.
 */
export function hasCountyData(stateCode: string): boolean {
  return stateCode in countyData && countyData[stateCode].length > 0;
}
