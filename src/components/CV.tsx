// src/sections/CV.tsx
import { SectionTitle } from "./SectionTitle";

export function CV() {
  return (
    <section id="cv" className="py-16">
      <SectionTitle>CV</SectionTitle>
      <div className="min-h-[40vh] md:min-h-[60vh] rounded-2xl p-4 border border-slate-100 dark:border-slate-800">
        <p className="mb-4 text-sm ">Consultez mon CV interactif ci-dessous. Vous pouvez aussi le télécharger.</p>
        <div className="w-full h-[80vh] md:h-[700px] bg-gray-50 dark:bg-slate-900 rounded-lg overflow-hidden border">
          <iframe src="/AyoubJaddaoui .pdf" title="CV - Ayoub Jaddaoui" className="w-full h-full" />
        </div>
        <div className="mt-4">
          <a href="/AyoubJaddaoui .pdf" download className="inline-block px-4 py-2 rounded-lg bg-indigo-600 text-white">Télécharger le CV</a>
        </div>
      </div>
    </section>
  );
}
