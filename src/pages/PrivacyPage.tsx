import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { site } from "@/content/site";

export function PrivacyPage() {
  return (
    <>
      <Helmet>
        <title>Privacy e Cookie policy | {site.name}</title>
        <meta name="description" content="Privacy e Cookie policy — pagina in preparazione." />
      </Helmet>
      <main className="bg-cream px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-[780px]">
          <h1 className="mb-4 font-display text-3xl font-bold text-blu">Privacy e Cookie policy</h1>
          <p className="mb-8 text-lg leading-relaxed text-muted">Pagina in preparazione.</p>
          <Link to="/" className="font-semibold text-blu no-underline hover:underline">
            ← Torna alla home
          </Link>
        </div>
      </main>
    </>
  );
}