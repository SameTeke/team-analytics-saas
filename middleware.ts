import createMiddleware from "next-intl/middleware";

const locales = ["en", "tr"] as const;

export default createMiddleware({
  locales,
  defaultLocale: "tr",
});

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
