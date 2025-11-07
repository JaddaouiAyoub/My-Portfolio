import { SectionTitle } from "../components/SectionTitle";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import easy from "../assets/easy.png";
import recruit from "../assets/recruit.jpg";
import chat from "../assets/chat.jpg";
import travel from "../assets/travel.png";
import photographer from "../assets/photographer.png";
import hotel from "../assets/hotel.png";

type Project = {
    title: string;
    img: string;
    desc: string;
    tech: string[];
    preview?: string | null;
    code?: string | null;
};

const projects: Project[] = [
    {
        title: "Travel With Kaoutar — Agence de voyages romantiques",
        img: travel,
        desc: "Travel With Kaoutar est une plateforme web élégante et animée conçue pour promouvoir des voyages romantiques à travers plusieurs destinations emblématiques (Turquie, France, Espagne, Italie). Développée avec React, Vite, Tailwind CSS et Framer Motion, elle offre une expérience immersive avec un mode sombre/clair, un fond animé avec tsParticles et des sections dynamiques (destinations, services, témoignages en carrousel, contact, etc.).",
        tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "tsParticles"],
        preview: "https://travel-with-kaoutar.vercel.app/", // si tu veux le déployer sur Vercel ensuite
        code: "https://...", // si tu veux mettre GitHub
    },
    {
        title: "Portfolio Photographe — Galerie artistique responsive",
        img: photographer, // ⚠️ penser à importer l'image correspondante
        desc: "Portfolio moderne et artistique développé avec React, Vite et Tailwind CSS, incluant un mode sombre, des animations fluides avec Framer Motion et une galerie d’images sous forme de mosaïque artistique adaptative (layout dynamique selon la catégorie : portrait, nature, urbain, événement). Intégration d’un chatbot via n8n pour assister les visiteurs.",
        tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "n8n Chatbot"],
        preview: "https://photograph-portfolio-two.vercel.app/", // ou lien si tu le déploies (Vercel par exemple)
        code: "#",
    },
    {
        title: "Hotel Booking Landing — React & Tailwind",
        img: hotel,
        desc: "Landing page moderne et optimisée pour un hôtel avec animations fluides (Framer Motion), Lazy Loading, intégration Stripe pour les réservations et images haute qualité via Unsplash. 100% responsive et pensée pour la performance et l'expérience utilisateur.",
        tech: ["React", "Tailwind CSS", "Framer Motion", "Stripe", "Unsplash"],
        preview: null,
        code: null,
    },

    {
        title: "EasyStock Maroc",
        img: easy,
        desc: "EasyStock Maroc est une plateforme de gestion de stock intelligente développée avec Spring Boot et Angular. Elle permet aux entreprises marocaines de suivre en temps réel leurs entrées et sorties de produits, d’automatiser les commandes fournisseurs et d’obtenir des statistiques précises sur les ventes et les ruptures de stock.",
        tech: ["Spring Boot", "Angular", "MySQL"],
        preview: "https://easy-stock-maroc.vercel.app/",
        code: "#",
    },
    {
        title: "EasyRecruit — Plateforme de recrutement intelligente",
        img: recruit,
        desc: "EasyRecruit est une application complète de gestion du recrutement intégrant l’intelligence artificielle pour simplifier et fiabiliser le processus de sélection. Elle permet aux entreprises de publier des offres, de recevoir et filtrer automatiquement les candidatures selon le profil et la pertinence du CV, grâce à un modèle d’IA basé sur le traitement du langage naturel (NLP). Un module d’analyse d’entretiens assisté par IA évalue la cohérence, la confiance et la communication du candidat, offrant ainsi un gain de temps et une meilleure objectivité dans le processus de recrutement. L’application intègre également Keycloak pour la gestion sécurisée des rôles et authentifications.",
        tech: ["Spring Boot", "Angular", "Keycloak", "Python (IA/NLP)", "FastAPI"],
        preview: null,
        code: "#",
    },
    {
        title: "Chat en temps réel",
        img: chat,
        desc: "Application de messagerie instantanée développée avec la stack MERN et Socket.io, permettant des conversations en temps réel avec indicateurs de saisie, statut en ligne/hors ligne et historique des discussions. Interface moderne, performante et responsive, pensée pour une expérience fluide.",
        tech: ["MongoDB", "Express", "React", "NodeJs", "Tailwind CSS", "Socket.io"],
        preview: null,
        code: "#",
    },
];

export function Projects() {
    const [expanded, setExpanded] = useState<string | null>(null);

    return (
        <section id="projects" className="py-16">
            <SectionTitle>Projets</SectionTitle>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projects.map((p) => {
                    const isOpen = expanded === p.title;

                    return (
                        <motion.article
                            key={p.title}
                            layout
                            transition={{ layout: { duration: 0.4, ease: "easeInOut" } }}
                            className="rounded-2xl overflow-hidden shadow-sm border border-[#EAB676]/20 dark:border-[#E3B23C]/30 cursor-default"
                        >
                            <div className="h-44">
                                <img
                                    src={p.img}
                                    alt={p.title}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                            </div>

                            <motion.div layout className="p-5">
                                <h3 className="font-semibold text-lg ">
                                    {p.title}
                                </h3>

                                {/* Description avec Voir plus / Voir moins */}
                                <motion.p
                                    layout
                                    className="text-sm mt-2 text-justify leading-relaxed"
                                >
                                    {isOpen ? p.desc : p.desc.slice(0, 130) + "..."}
                                </motion.p>

                                <button
                                    onClick={() => setExpanded(isOpen ? null : p.title)}
                                    className="mt-2 text-sm font-medium text-[#0639c7] dark:text-[#3108e6] hover:text-[#E3B23C] transition-colors"
                                >
                                    {isOpen ? "Voir moins" : "Voir plus"}
                                </button>

                                {/* Liste des technologies */}
                                <div className="flex flex-wrap gap-2 mt-3">
                                    {p.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="text-xs px-2 py-1 rounded-full bg-gradient-to-r from-[#EAB676]/20 to-[#E3B23C]/20 border border-[#EAB676]/30 dark:border-[#E3B23C]/30 font-medium"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                {/* Liens */}
                                <div className="mt-4 flex flex-wrap gap-3 text-sm">
                                    {p.preview ? (
                                        <a
                                            href={p.preview}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="underline text-[#721b4e] dark:text-[#EAB676] hover:text-[#E3B23C] transition-colors"
                                        >
                                            Prévisualisation
                                        </a>
                                    ) : (
                                        <span className="text-[#777777] dark:text-[#E3B23C]/70">
                                            Prévisualisation non déployée
                                        </span>
                                    )}

                                    {p.code && (
                                        <a
                                            href={p.code}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="underline text-[#721b4e] dark:text-[#EAB676] hover:text-[#E3B23C] transition-colors"
                                        >
                                            Code source
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        </motion.article>
                    );
                })}
            </div>
        </section>
    );
}
