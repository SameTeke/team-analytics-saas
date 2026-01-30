import { getRequestConfig } from "next-intl/server";

const supportedLocales = ["tr", "en"] as const;

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = typeof requestLocale === "string" ? requestLocale : await requestLocale;
  const resolvedLocale: string =
    requested && supportedLocales.includes(requested as (typeof supportedLocales)[number])
      ? requested
      : "tr";

  return {
    locale: resolvedLocale,
    messages: (await import(`../messages/${resolvedLocale}.json`)).default,
  };
});
