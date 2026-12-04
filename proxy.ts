import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals, and all files with an extension (e.g. icon.svg)
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
