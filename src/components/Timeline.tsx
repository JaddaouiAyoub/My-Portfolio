// src/sections/Timeline.tsx
import { SectionTitle } from "../components/SectionTitle";

export function Timeline() {
  return (
    <section id="timeline" className="py-12">
      <SectionTitle>Parcours académique</SectionTitle>

      <div className="bg-transparent rounded-2xl p-6 border border-[#EAB676]/20 dark:border-[#E3B23C]/30">
        <ol className="relative border-l border-[#EAB676]/30 dark:border-[#E3B23C]/40 ml-4 pl-6">
          {/* ENSA Marrakech */}
          <li className="mb-8">
            <div className="absolute -left-6 top-0 w-10 h-10 rounded-full flex items-center justify-center text-lg 
              bg-gradient-to-br from-[#EAB676] to-[#E3B23C] text-white shadow-md">
              🎓
            </div>
            <h4 className="font-semibold ">
              ENSA Marrakech
            </h4>
            <p className="text-sm font-semibold">
              Ingénieur en Génie Informatique — 2022–2025
            </p>
          </li>

          {/* Cycle préparatoire */}
          <li className="mb-8">
            
            <h4 className="text-sm font-semibold">
              Cycle préparatoire intégré
            </h4>
            <p className="text-sm ">
              2020–2022
            </p>
          </li>

          {/* Baccalauréat */}
          <li>
            <div className="absolute -left-6 top-35 w-10 h-10 rounded-full flex items-center justify-center text-lg 
              bg-gradient-to-br from-[#EAB676] to-[#E3B23C] text-white shadow-md">
              🎓
            </div>
            <h4 className="font-semibold ">
              Lycée Hassan II , Tinejdad
            </h4>
            <h4 className="text-sm font-semibold">
              Baccalauréat scientifique — Physique-Chimie
            </h4>
            <p className="text-sm ">
              2017–2020
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
