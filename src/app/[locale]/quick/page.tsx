"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { US_STATES, US_TERRITORIES } from "@/data/usStates";
import { getStateData } from "@/data/states";
import { StateMarriageRecords, CountyOffice } from "@/types";
import { getCountyFromZip, hasZipLookup } from "@/lib/zipToCounty";
import { findCountyOffice, hasCountyData } from "@/data/countyOffices";
import { getFeedbackUrl } from "@/lib/feedback";
import { formatFee } from "@/lib/format";

export default function QuickPage() {
  const t = useTranslations("Quick");
  const ta = useTranslations("MarriedAbroad");
  const tc = useTranslations("Common");
  const tr = useTranslations("Results");

  const locale = useLocale();
  const [stateCode, setStateCode] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [showMarriedAbroad, setShowMarriedAbroad] = useState(false);

  const stateData = stateCode ? getStateData(stateCode) : undefined;

  // County lookup
  const countyName =
    zipCode.length >= 3 && stateCode
      ? getCountyFromZip(zipCode, stateCode)
      : undefined;
  const countyOffice =
    countyName && stateCode
      ? findCountyOffice(stateCode, countyName)
      : undefined;

  const showZipInput = stateData && hasZipLookup(stateCode);

  return (
    <main className="min-h-screen px-4 py-8 sm:py-16">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            {t("title")}
          </h1>
          <p className="text-slate-500">{t("subtitle")}</p>
        </div>

        {/* State selector + optional zip */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm mb-8">
          <div className="flex flex-col gap-4">
            <div className="flex-1">
              <label
                htmlFor="state"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                {t("stateLabel")}
              </label>
              <select
                id="state"
                value={stateCode}
                onChange={(e) => {
                  setStateCode(e.target.value);
                  setZipCode("");
                }}
                className="w-full p-3 border border-slate-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
              >
                <option value="">{t("statePlaceholder")}</option>
                <optgroup label={t("statesGroup")}>
                  {US_STATES.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label={t("territoriesGroup")}>
                  {US_TERRITORIES.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
              </select>
              <button
                onClick={() => setShowMarriedAbroad(true)}
                className="mt-2 py-2 text-sm text-slate-500 hover:text-rose-700 underline transition-colors"
              >
                {t("marriedAbroad")}
              </button>
            </div>

            {/* Zip code input */}
            {showZipInput && (
              <div>
                <label
                  htmlFor="zip"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  {t("zipLabel")}{" "}
                  <span className="text-slate-400 font-normal">
                    {t("zipOptional")}
                  </span>
                </label>
                <input
                  id="zip"
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  value={zipCode}
                  onChange={(e) =>
                    setZipCode(e.target.value.replace(/\D/g, ""))
                  }
                  placeholder={t("zipPlaceholder")}
                  className="w-full p-3 border border-slate-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
            )}
          </div>
        </div>

        {/* Married abroad */}
        {showMarriedAbroad && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm mb-8">
            <h2 className="text-xl font-bold mb-2">{ta("title")}</h2>
            <p className="text-slate-500 mb-4">{ta("subtitle")}</p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-4">
              <h3 className="font-semibold text-blue-800 mb-3">
                {ta("validTitle")}
              </h3>
              <p className="text-sm text-blue-700 mb-4">{ta("validDesc")}</p>
              <ul className="text-sm text-blue-700 space-y-2 list-disc list-outside ml-4">
                <li>{ta("apostille")}</li>
                <li>{ta("translation")}</li>
                <li>{ta("embassy")}</li>
                <li>{ta("stateDept")}</li>
              </ul>
            </div>
            <div className="bg-slate-50 rounded-lg p-4 mb-4">
              <p className="text-sm text-slate-600">
                <span className="font-medium">{ta("notSureTitle")}</span>{" "}
                {ta("notSureDesc")}
              </p>
            </div>
            <button
              onClick={() => setShowMarriedAbroad(false)}
              className="text-blue-600 hover:text-blue-800 font-medium text-sm py-2"
            >
              &larr; {ta("backToState")}
            </button>
          </div>
        )}

        {/* State not supported */}
        {stateCode && !stateData && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-8">
            <p className="font-semibold text-amber-800 mb-3">
              {t("noGuide", {
                state:
                  [...US_STATES, ...US_TERRITORIES].find(
                    (s) => s.code === stateCode
                  )?.name || stateCode,
              })}
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              <ResourceCard
                href="https://www.vitalchek.com"
                title={t("vitalchekTitle")}
                desc={t("vitalchekDesc")}
                tag={t("fastest")}
              />
              <ResourceCard
                href="https://www.cdc.gov/nchs/w2w/index.htm"
                title={t("cdcTitle")}
                desc={t("cdcDesc")}
                tag={t("cheapest")}
              />
            </div>
          </div>
        )}

        {/* Results */}
        {stateData && (
          <QuickResults
            stateData={stateData}
            countyName={countyName}
            countyOffice={countyOffice}
            t={t}
            tCommon={tc}
            tResults={tr}
            locale={locale}
          />
        )}

        {/* Link to guided path */}
        <div className="text-center mt-8 space-y-3">
          <p className="text-slate-500 text-sm">
            {t("noPhotoIdPrompt")}
          </p>
          <Link
            href="/intake"
            className="inline-block text-blue-600 hover:text-blue-800 font-medium"
          >
            {t("useGuidedTool")} &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}

function QuickResults({
  stateData,
  countyName,
  countyOffice,
  t,
  tCommon,
  tResults,
  locale,
}: {
  stateData: StateMarriageRecords;
  countyName: string | undefined;
  countyOffice: CountyOffice | undefined;
  t: ReturnType<typeof useTranslations>;
  tCommon: ReturnType<typeof useTranslations>;
  tResults: ReturnType<typeof useTranslations>;
  locale: string;
}) {
  const dateLocale = locale === "es" ? "es-US" : "en-US";

  return (
    <div>
      {/* County office card */}
      {countyOffice && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-5 mb-6">
          <h3 className="font-semibold text-green-800 mb-2">
            {t("nearestOffice", { name: countyOffice.name })}
          </h3>
          <div className="text-sm text-green-700 space-y-1">
            <p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(countyOffice.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-green-900"
              >
                {countyOffice.address}
              </a>
            </p>
            <p>
              <a
                href={`tel:${countyOffice.phone.replace(/[^\d+]/g, "")}`}
                className="underline hover:text-green-900"
              >
                {countyOffice.phone}
              </a>
            </p>
            {countyOffice.hours && <p>{countyOffice.hours}</p>}
            {countyOffice.website && (
              <p>
                <a
                  href={countyOffice.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-800 font-medium"
                >
                  {tCommon("website")} &rarr;
                </a>
              </p>
            )}
          </div>
        </div>
      )}

      {/* County found but no office data */}
      {countyName && !countyOffice && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-6">
          <p className="text-sm text-blue-800">
            {tResults("countyNoDetails", { county: countyName })}
          </p>
        </div>
      )}

      {/* County info callout (when no zip entered) */}
      {!countyName && stateData.recordStructure !== "state" && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-6">
          <p className="text-sm text-blue-800">
            {t("countyNote", { state: stateData.stateName })}
          </p>
          {stateData.countyInfo.directoryUrl && (
            <a
              href={stateData.countyInfo.directoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-sm text-blue-600 hover:text-blue-800 font-medium underline"
            >
              {t("countyDirectory")} &rarr;
            </a>
          )}
        </div>
      )}

      {/* Fee waiver callout */}
      {stateData.feeWaivers.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-6">
          <p className="font-semibold text-amber-800 mb-2">
            {stateData.feeWaivers.length === 1
              ? t("feeWaiverInfo")
              : t("feeWaiversAvailable")}
          </p>
          {stateData.feeWaivers.length === 1 ? (
            <p className="text-sm text-amber-700">
              <span className="font-medium">
                {stateData.feeWaivers[0].eligibility}:
              </span>{" "}
              {stateData.feeWaivers[0].howToClaim}
              {stateData.feeWaivers[0].citation && (
                <span className="text-amber-600">
                  {" "}
                  ({stateData.feeWaivers[0].citation})
                </span>
              )}
            </p>
          ) : (
            <ul className="text-sm text-amber-700 space-y-1.5 list-disc list-outside ml-4">
              {stateData.feeWaivers.map((w, i) => (
                <li key={i}>
                  <span className="font-medium">{w.eligibility}:</span>{" "}
                  {w.howToClaim}
                  {w.citation && (
                    <span className="text-amber-600"> ({w.citation})</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Method comparison cards */}
      <h2 className="font-bold text-lg mb-4">
        {t("howToGet", { state: stateData.stateName })}
      </h2>

      <div className="grid gap-4 sm:grid-cols-3 mb-6">
        {/* In Person */}
        {(stateData.stateRequestMethods?.inPerson || countyOffice) && (
          <MethodCard
            title={t("inPerson")}
            tag={t("fastest")}
            tagColor="green"
            cost={formatFee(
              stateData.stateRequestMethods?.inPerson?.fee ?? stateData.fees.stateFee ?? 0
            )}
            time={stateData.stateRequestMethods?.inPerson?.processingTime ?? "Same day"}
            details={
              countyOffice
                ? t("visitOffice", { name: countyOffice.name })
                : stateData.stateRequestMethods?.inPerson
                  ? t("visitOffice", { name: stateData.stateRequestMethods.inPerson.locations })
                  : ""
            }
            note={stateData.stateRequestMethods?.inPerson?.notes}
            cta={
              countyOffice?.website
                ? { url: countyOffice.website, label: t("officeWebsite") }
                : stateData.stateOffice?.website
                  ? { url: stateData.stateOffice.website, label: t("officeWebsite") }
                  : undefined
            }
          />
        )}

        {/* Online */}
        {stateData.stateRequestMethods?.online && (
          <MethodCard
            title={t("online")}
            tag={t("mostConvenient")}
            tagColor="blue"
            cost={
              stateData.stateRequestMethods.online.additionalFee
                ? t("serviceFee", {
                    base: formatFee(stateData.stateRequestMethods.online.fee ?? stateData.fees.stateFee ?? 0),
                    extra: formatFee(stateData.stateRequestMethods.online.additionalFee),
                  })
                : formatFee(stateData.stateRequestMethods.online.fee ?? stateData.fees.stateFee ?? 0)
            }
            time={t("onlineTime")}
            details={
              stateData.stateRequestMethods.online.provider === "vitalchek"
                ? t("orderVitalchek")
                : t("orderStatePortal", { state: stateData.stateName })
            }
            note={stateData.stateRequestMethods.online.notes}
            cta={{
              url: stateData.stateRequestMethods.online.url,
              label: t("orderOnline"),
            }}
          />
        )}

        {/* Mail */}
        {stateData.stateRequestMethods?.mail && (
          <MethodCard
            title={t("byMail")}
            tag={t("cheapest")}
            tagColor="amber"
            cost={formatFee(
              stateData.stateRequestMethods.mail.fee ?? stateData.fees.stateFee ?? 0
            )}
            time={stateData.stateRequestMethods.mail.processingTime}
            details={t("mailTo", { address: stateData.stateRequestMethods.mail.address })}
            note={stateData.stateRequestMethods.mail.notes}
            cta={
              stateData.applicationFormUrl
                ? { url: stateData.applicationFormUrl, label: t("downloadFormPdf") }
                : undefined
            }
          />
        )}
      </div>

      {/* What you'll need */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <h3 className="font-semibold mb-3">{t("whatYouNeed")}</h3>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm text-slate-600">
          <div className="flex items-start gap-2">
            <span className="text-slate-400 mt-0.5">-</span>
            <span>{t("needPhotoId")}</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-slate-400 mt-0.5">-</span>
            <span>
              {t("needPayment", {
                fee: formatFee(stateData.fees.stateFee ?? 0),
                methods: stateData.fees.paymentMethods.join(", "),
              })}
            </span>
          </div>
          {stateData.applicationFormUrl && (
            <div className="flex items-start gap-2">
              <span className="text-slate-400 mt-0.5">-</span>
              <span>
                {t("needFormLabel")}{" "}
                <a
                  href={stateData.applicationFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  {t("applicationForm")}
                </a>{" "}
                {t("forMailInPerson")}
              </span>
            </div>
          )}
          <div className="flex items-start gap-2">
            <span className="text-slate-400 mt-0.5">-</span>
            <span>{t("needMarriageInfo")}</span>
          </div>
        </div>
      </div>

      {/* Footer: office contact, notes, disclaimer */}
      {stateData.stateOffice && (
        <div className="bg-slate-50 rounded-xl p-6 text-sm text-slate-600 space-y-4">
          <div>
            <p className="font-medium text-slate-700">{stateData.stateOffice.name}</p>
            <p>{stateData.stateOffice.address}</p>
            <p>
              <a
                href={`tel:${stateData.stateOffice.phone.replace(/[^\d+]/g, "")}`}
                className="text-blue-600 hover:text-blue-800"
              >
                {stateData.stateOffice.phone}
              </a>
              {" · "}
              <a
                href={stateData.stateOffice.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800"
              >
                {tCommon("website")}
              </a>
            </p>
          </div>

          {stateData.specialNotes && stateData.specialNotes.length > 0 && (
            <ul className="text-xs sm:text-sm text-slate-500 space-y-1">
              {stateData.specialNotes.map((note, i) => (
                <li key={i}>* {note}</li>
              ))}
            </ul>
          )}

          <p className="text-xs sm:text-sm text-slate-500 pt-2 border-t border-slate-200">
            {t("infoDisclaimer")}
            {stateData.lastVerified &&
              stateData.lastVerified !== "unverified" && (
                <>
                  {" "}
                  {tResults("lastVerified", {
                    date: new Date(
                      stateData.lastVerified + "T00:00:00"
                    ).toLocaleDateString(dateLocale, {
                      month: "long",
                      year: "numeric",
                    }),
                  })}
                </>
              )}{" "}
            <a
              href={getFeedbackUrl(stateData.stateName)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-700 underline"
            >
              {tResults("seeError")}
            </a>
          </p>
        </div>
      )}
    </div>
  );
}

function MethodCard({
  title,
  tag,
  tagColor,
  cost,
  time,
  details,
  note,
  cta,
}: {
  title: string;
  tag: string;
  tagColor: "green" | "blue" | "amber";
  cost: string;
  time: string;
  details: string;
  note?: string;
  cta?: { url: string; label: string };
}) {
  const tagStyles = {
    green: "bg-green-100 text-green-700",
    blue: "bg-blue-100 text-blue-700",
    amber: "bg-amber-100 text-amber-700",
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-lg">{title}</h3>
        <span
          className={`text-xs font-medium px-2 py-0.5 rounded-full ${tagStyles[tagColor]}`}
        >
          {tag}
        </span>
      </div>
      <div className="flex gap-3 text-sm text-slate-500 mb-3">
        <span className="font-medium text-slate-700">{cost}</span>
        <span className="text-slate-300">|</span>
        <span>{time}</span>
      </div>
      <p className="text-sm text-slate-600 mb-3">{details}</p>
      {note && (
        <p className="text-xs text-slate-500 mb-3">{note}</p>
      )}
      <div className="flex-1" />
      {cta && (
        <a
          href={cta.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-center bg-rose-800 text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-rose-700 transition-colors"
        >
          {cta.label} &rarr;
        </a>
      )}
    </div>
  );
}

function ResourceCard({
  href,
  title,
  desc,
  tag,
}: {
  href: string;
  title: string;
  desc: string;
  tag: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-white rounded-lg border border-amber-200 p-4 hover:border-amber-400 transition-colors"
    >
      <div className="flex items-center justify-between mb-1">
        <p className="font-medium text-amber-800">{title}</p>
        <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
          {tag}
        </span>
      </div>
      <p className="text-sm text-amber-600">{desc}</p>
    </a>
  );
}
