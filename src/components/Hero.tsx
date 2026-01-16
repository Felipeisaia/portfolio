import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import FadeIn from "./FadeIn";

export default function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center bg-slate-950 text-white relative overflow-hidden">
      
      {/* --- FUNDO AURORA --- */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-600/30 rounded-full blur-[100px] opacity-50 animate-pulse"></div>
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-cyan-500/20 rounded-full blur-[100px] opacity-50 animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="text-center z-10 px-4">
        <FadeIn>
          <span className="inline-block py-1 px-3 rounded-full bg-slate-800/50 border border-slate-700 text-cyan-400 text-sm font-mono mb-6">
            👋 Olá, eu sou Felipe Isaia
          </span>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Transformando ideias em <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              soluções digitais.
            </span>
          </h1>
        </FadeIn>
        
        <FadeIn delay={0.4}>
          <p className="text-slate-400 max-w-xl mx-auto mb-10 text-lg leading-relaxed">
            Acadêmico do <strong>5º semestre de Sistemas de Informação na UFN</strong>. 
            <br className="hidden md:block" />
            Desenvolvedor Full Stack focado em criar experiências modernas e performáticas usando <strong className="text-white">React, Vue e Node.js</strong>.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.6}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* O BOTÃO QUE ROLA PARA O CONTATO */}
            <Link 
              href="#contact" 
              className="px-8 py-4 bg-cyan-500 text-slate-950 rounded-full font-bold hover:bg-cyan-400 transition hover:shadow-lg hover:shadow-cyan-500/25 w-full sm:w-auto text-center"
            >
              Vamos conversar
            </Link>
            
            <div className="flex gap-4">
               <a href="https://github.com/Felipeisaia" target="_blank" className="p-4 bg-slate-800 rounded-full hover:bg-slate-700 transition hover:text-cyan-400">
                 <FaGithub size={24} />
               </a>
               <a href="https://www.linkedin.com/in/felipe-isaia-1abb4b37b/" target="_blank" className="p-4 bg-slate-800 rounded-full hover:bg-slate-700 transition hover:text-cyan-400">
                 <FaLinkedin size={24} />
               </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}