import Link from "next/link";

// Filet de sécurité pour les requêtes qui ne passent pas par une langue
// (rare). Les 404 habituelles utilisent app/[locale]/not-found.tsx.
export default function GlobalNotFound() {
  return (
    <html lang="fr">
      <body className="flex min-h-dvh items-center justify-center bg-background p-6 text-center">
        <main className="max-w-md space-y-4">
          <h1 className="text-2xl font-bold">Page introuvable · Page not found</h1>
          <p>
            <Link href="/" className="font-semibold text-copper-700 underline underline-offset-4">
              Retour à l&apos;accueil · Back to home page
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
