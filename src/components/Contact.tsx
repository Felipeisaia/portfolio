import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import FadeIn from "./FadeIn"; 

export default function Contact() {
  return (
    <footer id="contact" className="py-24 bg-slate-950 text-white border-t border-slate-800 relative overflow-hidden">

       <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">

        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Vamos trabalhar juntos?</h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="text-slate-400 mb-10 max-w-lg mx-auto text-lg">
            Estou sempre aberto a novas oportunidades e desafios. 
            Se você tem uma proposta ou quer apenas trocar uma ideia, minha caixa de entrada está aberta.
          </p>
        </FadeIn>

        <FadeIn delay={0.4}>
          <a 
            href="mailto:felipeisaia@gmail.com" 
            className="inline-block bg-cyan-500 text-slate-950 font-bold px-8 py-4 rounded-full hover:bg-cyan-400 transition hover:shadow-lg hover:shadow-cyan-500/25 mb-12"
          >
            Mandar um e-mail 👋
          </a>
        </FadeIn>

        <FadeIn delay={0.6}>
          <div className="flex justify-center gap-6 text-slate-500 mb-12">
              <a href="https://github.com/Felipeisaia" target="_blank" className="text-2xl hover:text-white transition hover:-translate-y-1"><FaGithub /></a>
              <a href="https://www.linkedin.com/in/felipe-isaia-1abb4b37b/" target="_blank" className="text-2xl hover:text-white transition hover:-translate-y-1"><FaLinkedin /></a>
              <a href="https://www.instagram.com/felipeisaia1/" target="_blank" className="text-2xl hover:text-white transition hover:-translate-y-1"><FaInstagram /></a>
          </div>
        </FadeIn>
        
        <FadeIn delay={0.8}>
          <p className="text-sm text-slate-600">
            © {new Date().getFullYear()} Felipe Isaia. Desenvolvido com Next.js e Tailwind.
          </p>
        </FadeIn>
      </div>
    </footer>
  );
}