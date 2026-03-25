import { IntakeAnswers, StateMarriageRecords, CountyOffice, ActionStep, RequestMethodOption } from "@/types";
import { formatFee } from "./format";
import { BIRTH_CERT_URL } from "./crossLinks";

type T = (key: string, params?: Record<string, string | number>) => string;

export function generatePlan(
  answers: IntakeAnswers,
  stateData: StateMarriageRecords,
  countyOffice: CountyOffice | undefined,
  t: T
): ActionStep[] {
  const steps: ActionStep[] = [];
  let order = 1;

  const hasId = answers.hasGovernmentId;
  const officeName = countyOffice?.name ?? stateData.stateOffice?.name ?? stateData.countyInfo.officeTitle;
  const officePhone = countyOffice?.phone ?? stateData.stateOffice?.phone ?? "";

  // --- Married abroad ---
  if (answers.circumstances.includes("married-abroad")) {
    steps.push({
      order: order++,
      title: t("marriedAbroadTitle"),
      description: t("marriedAbroadDesc"),
      critical: true,
      tips: [
        t("marriedAbroadTip1"),
        t("marriedAbroadTip2"),
        t("marriedAbroadTip3"),
        t("marriedAbroadTip4"),
      ],
    });
    return steps; // No further steps needed for US process
  }

  // --- No ID ---
  if (!hasId) {
    steps.push({
      order: order++,
      title: t("noIdTitle"),
      description: t("noIdDesc", { office: officeName, phone: officePhone }),
      critical: true,
      link: stateData.requirements.acceptableIdUrl
        ? { url: stateData.requirements.acceptableIdUrl, label: t("acceptableIdLink", { state: stateData.stateName }) }
        : undefined,
      tips: [
        t("noIdTip1"),
        t("noIdTip2"),
        t("noIdTip3"),
        t("noIdTip4"),
      ],
    });
  }

  // --- Don't know county ---
  if (answers.circumstances.includes("dont-know-county")) {
    steps.push({
      order: order++,
      title: t("dontKnowCountyTitle"),
      description: t("dontKnowCountyDesc"),
      tips: [
        t("dontKnowCountyTip1"),
        t("dontKnowCountyTip2"),
        t("dontKnowCountyTip3"),
        t("dontKnowCountyTip4"),
      ],
    });
  }

  // --- Same-sex pre-2015 ---
  if (answers.circumstances.includes("same-sex-pre-2015")) {
    steps.push({
      order: order++,
      title: t("sameSexTitle"),
      description: t("sameSexDesc"),
      tips: [
        t("sameSexTip1"),
        t("sameSexTip2"),
        t("sameSexTip3"),
      ],
    });
  }

  // --- Lost certificate ---
  if (answers.circumstances.includes("lost-certificate")) {
    steps.push({
      order: order++,
      title: t("lostCertTitle"),
      description: t("lostCertDesc"),
      tips: [
        t("lostCertTip1"),
        t("lostCertTip2"),
      ],
    });
  }

  // --- Fee waivers ---
  if (stateData.feeWaivers.length > 0) {
    const waiverTips: string[] = [];
    for (const w of stateData.feeWaivers) {
      waiverTips.push(`${w.eligibility}: ${w.howToClaim}`);
    }
    waiverTips.push(t("feeWaiverTip1"));
    waiverTips.push(t("feeWaiverTip2"));

    steps.push({
      order: order++,
      title: t("feeWaiverTitle"),
      description: "",
      tips: waiverTips,
    });
  }

  // --- Homeless ---
  if (answers.circumstances.includes("homeless")) {
    steps.push({
      order: order++,
      title: t("homelessTitle"),
      description: t("homelessDesc"),
      tips: [
        t("homelessTip1"),
        t("homelessTip2"),
        t("homelessTip3"),
      ],
    });
  }

  // --- Incarcerated ---
  if (answers.circumstances.includes("incarcerated")) {
    steps.push({
      order: order++,
      title: t("incarceratedTitle"),
      description: t("incarceratedDesc"),
      tips: [
        t("incarceratedTip1"),
        t("incarceratedTip2"),
        t("incarceratedTip3"),
      ],
    });
  }

  // --- Gather documents ---
  steps.push({
    order: order++,
    title: t("gatherDocsTitle"),
    description: hasId
      ? t("gatherDocsDescWithId", { ids: stateData.requirements.primaryId.join(", ") })
      : t("gatherDocsDescWithoutId"),
    tips: [
      t("gatherDocsTip1"),
      t("gatherDocsTip2", { paymentMethods: stateData.fees.paymentMethods.join(", ") }),
    ],
    link: hasId && stateData.requirements.acceptableIdUrl
      ? { url: stateData.requirements.acceptableIdUrl, label: t("acceptableIdLink", { state: stateData.stateName }) }
      : stateData.applicationFormUrl
        ? { url: stateData.applicationFormUrl, label: t("downloadFormLink") }
        : undefined,
    secondaryLink: hasId && stateData.requirements.acceptableIdUrl && stateData.applicationFormUrl
      ? { url: stateData.applicationFormUrl, label: t("downloadFormLink") }
      : undefined,
  });

  // --- Submit request (method comparison) ---
  const methodOptions: RequestMethodOption[] = [];

  // In-Person — prefer county office when available
  if (stateData.stateRequestMethods?.inPerson || countyOffice) {
    const ip = stateData.stateRequestMethods?.inPerson;
    const inPersonContact = countyOffice
      ? {
          name: countyOffice.name,
          address: countyOffice.address,
          phone: countyOffice.phone,
          hours: countyOffice.hours,
          website: countyOffice.website,
        }
      : stateData.stateOffice
        ? {
            name: stateData.stateOffice.name,
            address: stateData.stateOffice.address,
            phone: stateData.stateOffice.phone,
            hours: stateData.stateOffice.hours,
            website: stateData.stateOffice.website,
          }
        : undefined;

    methodOptions.push({
      method: "inPerson",
      label: t("methodInPerson"),
      tag: t("tagFastest"),
      cost: formatFee(ip?.fee ?? stateData.fees.stateFee ?? 0),
      time: ip?.processingTime ?? t("inPersonSameDay"),
      description: countyOffice
        ? t("inPersonDescCounty", { county: countyOffice.county })
        : t("inPersonDesc"),
      tips: countyOffice ? [t("inPersonTipCounty")] : undefined,
      contact: inPersonContact,
    });
  }

  if (stateData.stateRequestMethods?.online) {
    const on = stateData.stateRequestMethods.online;
    const baseFee = on.fee ?? stateData.fees.stateFee ?? 0;
    methodOptions.push({
      method: "online",
      label: t("methodOnline"),
      tag: t("tagMostConvenient"),
      cost: on.additionalFee
        ? t("serviceFee", { base: formatFee(baseFee), extra: formatFee(on.additionalFee) })
        : formatFee(baseFee),
      time: t("onlineTime"),
      description:
        on.provider === "vitalchek"
          ? t("onlineDescVitalchek")
          : t("onlineDescState", { state: stateData.stateName }),
      link: { url: on.url, label: t("goToOnlineOrdering") },
      tips: on.additionalFee
        ? [t("onlineTipFee", { fee: formatFee(on.additionalFee) })]
        : undefined,
    });
  }

  if (stateData.stateRequestMethods?.mail) {
    const ml = stateData.stateRequestMethods.mail;
    methodOptions.push({
      method: "mail",
      label: t("methodByMail"),
      tag: t("tagCheapest"),
      cost: formatFee(ml.fee ?? stateData.fees.stateFee ?? 0),
      time: ml.processingTime,
      description: t("mailDesc"),
      tips: [t("mailTipCertified")],
    });
  }

  steps.push({
    order: order++,
    title: t("submitTitle"),
    description: t("submitDesc"),
    tips: [t("submitTip1"), t("submitTip2")],
    methodOptions,
  });

  // --- State-specific notes ---
  if (stateData.specialNotes && stateData.specialNotes.length > 0) {
    steps.push({
      order: order++,
      title: t("stateNotesTitle", { state: stateData.stateName }),
      description: stateData.specialNotes.join("\n\n"),
    });
  }

  // --- Next steps based on reason ---
  const nextStepContent = getNextStepContent(answers.reason, t);
  if (nextStepContent) {
    steps.push({
      order: order++,
      title: nextStepContent.title,
      description: nextStepContent.description,
      tips: nextStepContent.tips,
      link: nextStepContent.link,
    });
  }

  return steps;
}

function getNextStepContent(
  reason: IntakeAnswers["reason"],
  t: T
): { title: string; description: string; tips?: string[]; link?: { url: string; label: string } } | null {
  const birthCertLink = { url: BIRTH_CERT_URL, label: t("crossLinkBirthCert") };

  switch (reason) {
    case "name-change":
      return {
        title: t("nextNameChangeTitle"),
        description: t("nextNameChangeDesc"),
        tips: [
          t("nextNameChangeTip1"),
          t("nextNameChangeTip2"),
          t("nextNameChangeTip3"),
          t("nextNameChangeTip4"),
          t("nextNameChangeTip5"),
          t("crossLinkBirthCertNameChange"),
        ],
        link: birthCertLink,
      };
    case "passport":
      return {
        title: t("nextNameChangeTitle"),
        description: t("nextPassport"),
        tips: [t("crossLinkBirthCertPassport")],
        link: birthCertLink,
      };
    case "real-id":
      return {
        title: t("nextNameChangeTitle"),
        description: t("nextRealId"),
        tips: [t("crossLinkBirthCertRealId")],
        link: birthCertLink,
      };
    case "divorce":
      return {
        title: t("nextNameChangeTitle"),
        description: t("nextDivorce"),
      };
    case "immigration":
      return {
        title: t("nextNameChangeTitle"),
        description: t("nextImmigration"),
        tips: [t("crossLinkBirthCertImmigration")],
        link: birthCertLink,
      };
    case "benefits":
      return {
        title: t("nextNameChangeTitle"),
        description: t("nextBenefits"),
      };
    default:
      return {
        title: t("nextNameChangeTitle"),
        description: t("nextDefault"),
      };
  }
}
