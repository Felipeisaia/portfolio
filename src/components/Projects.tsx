"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import FadeIn from "./FadeIn";

const projects = [
    {
        title: "AlceFamily",
        tech: "Vue.js • Node.js • Prisma",
        description: "SaaS completo para criação de páginas comemorativas. Sistema de gestão de usuários e geração dinâmica de QR Codes.",
        siteLink: "https://alcefamily.shop/",
        repoLink: "https://github.com/Felipeisaia/NatalFamilia-main",
        image: "/images/alcefamily.png",
        color: "bg-red-500"
    },
    {
        title: "Gestão de Acervo",
        tech: "Java 21 • SQL Server • JavaFX",
        description: "Sistema Desktop com arquitetura MVC e DAO. Transações ACID, auditoria via Triggers e controle de acesso.",
        siteLink: "https://www.youtube.com/watch?v=h1TVhw8w6M8",
        repoLink: "https://github.com/Felipeisaia/SistemaDeGerenciamentoDeAcervo_MuseuTrezeDeMaio",
        image: "/images/museu.png",
        color: "bg-orange-500"
    },
    {
        title: "Portfólio Pessoal",
        tech: "React • Next.js • Tailwind",
        description: "Este site! Animações fluidas, performance e design responsivo moderno.",
        siteLink: "https://portfolio-henna-beta-69.vercel.app/",
        repoLink: "https://github.com/Felipeisaia/portfolio",
        image: "/images/portfolio.png",
        color: "bg-cyan-500"
    },
    {
        title: "MyMoney",
        tech: "React • Fastify • Prisma • TypeScript",
        description: "Aplicação Full Stack de gestão financeira com dashboards dinâmicos, integração com banco de dados relacional e dashboards visuais.",
        siteLink: "https://mymoney-api-delta.vercel.app/",
        repoLink: "https://github.com/Felipeisaia/mymoney-api",
        image: "/images/mymoney.png",
        color: "bg-emerald-500"
    },
];

export default function Projects() {
    const [width, setWidth] = useState(0);
    const carousel = useRef<HTMLDivElement>(null);
    const isSlider = projects.length > 3;

    useEffect(() => {
        const updateWidth = () => {
            if (carousel.current) {
                const newWidth = carousel.current.scrollWidth - carousel.current.offsetWidth;
                setWidth(newWidth > 0 ? newWidth + 20 : 0);
            }
        };

        updateWidth();

        setTimeout(updateWidth, 100);

        window.addEventListener("resize", updateWidth);
        return () => window.removeEventListener("resize", updateWidth);

    }, [projects.length, isSlider]);

    return (
        <section id="projects" className="py-24 bg-slate-900 text-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4">
                <FadeIn>
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Projetos em Destaque</h2>
                        <p className="text-slate-400">
                            {isSlider ? "Arraste para o lado para ver mais →" : "Meus principais projetos recentes"}
                        </p>
                    </div>
                </FadeIn>

                <motion.div
                    ref={carousel}
                    className={`overflow-hidden ${isSlider ? "cursor-grab active:cursor-grabbing" : ""}`}
                    whileTap={isSlider ? { cursor: "grabbing" } : {}}
                >
                    <motion.div

                        drag={isSlider && width > 0 ? "x" : false}

                        dragConstraints={{ right: 0, left: -width }}

                        dragElastic={0.1}
                        dragMomentum={true}

                        className={isSlider ? "flex gap-8" : "grid grid-cols-1 md:grid-cols-3 gap-8"}
                    >
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                className={isSlider ? "min-w-[350px] md:min-w-[450px] h-full" : "h-full"}
                            >
                                <div className="group relative bg-slate-950 rounded-2xl border border-slate-800 hover:border-slate-600 transition-all duration-300 h-[550px] flex flex-col overflow-hidden shadow-xl select-none">
                                    <div className={`absolute top-0 right-0 w-24 h-24 ${project.color} blur-[60px] opacity-20 rounded-full group-hover:opacity-40 transition duration-500 z-10`}></div>

                                    <div className="relative h-64 w-full overflow-hidden shrink-0">
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-105 pointer-events-none"
                                            draggable={false}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80"></div>
                                    </div>

                                    <div className="p-8 relative z-20 -mt-6 flex flex-col grow">
                                        <h3 className="text-2xl font-bold mb-2 group-hover:text-cyan-400 transition">{project.title}</h3>
                                        <p className="text-sm font-mono text-slate-500 mb-4">{project.tech}</p>
                                        <p className="text-slate-300 mb-6 leading-relaxed text-sm grow">
                                            {project.description}
                                        </p>

                                        <div className="flex gap-4 mt-auto">
                                            {project.siteLink && (
                                                <a
                                                    href={project.siteLink}
                                                    target="_blank"
                                                    className="flex-1 inline-flex justify-center items-center gap-2 bg-cyan-500 text-slate-950 py-3 rounded-lg font-bold hover:bg-cyan-400 transition text-sm shadow-lg shadow-cyan-500/20"
                                                >
                                                    <FaExternalLinkAlt /> Ver
                                                </a>
                                            )}

                                            {project.repoLink && (
                                                <a
                                                    href={project.repoLink}
                                                    target="_blank"
                                                    className="flex-1 inline-flex justify-center items-center gap-2 bg-slate-800 border border-slate-700 text-white py-3 rounded-lg font-bold hover:bg-slate-700 transition text-sm"
                                                >
                                                    <FaGithub /> Code
                                                </a>
                                            )}
                                            {!project.repoLink && !project.siteLink && (
                                                <span className="text-slate-500 text-sm italic w-full text-center">Em desenvolvimento</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}