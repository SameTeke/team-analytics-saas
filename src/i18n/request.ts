import { getRequestConfig } from "next-intl/server";

const supportedLocales = ["tr", "en"] as const;

export default getRequestConfig(async ({ locale }) => {
  const resolvedLocale = supportedLocales.includes(
    locale as (typeof supportedLocales)[number]
  )
    ? locale
    : "tr";

  return {
    locale: resolvedLocale,
    messages: (await import(`../messages/${resolvedLocale}.json`)).default,
  };
});
