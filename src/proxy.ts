import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Phase 1 : gestion de la langue uniquement.
// La session Supabase et la protection des routes par rôle arrivent en Phase 3.
export default createMiddleware(routing);

export const config = {
  // Tout sauf les routes API, les fichiers internes de Next et les fichiers statiques.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
