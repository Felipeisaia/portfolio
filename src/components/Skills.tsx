import { 
  SiJavascript, SiTypescript, SiReact, SiNextdotjs, 
  SiVuedotjs, SiNodedotjs, SiPrisma, SiPostgresql, 
  SiGit 
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import FadeIn from "./FadeIn"; 

const skills = [
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
  { name: "React", icon: <SiReact className="text-cyan-400" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
  { name: "Vue.js", icon: <SiVuedotjs className="text-green-400" /> },
  { name: "Node.js", icon: <SiNodedotjs className="text-green-500" /> },
  { name: "Prisma", icon: <SiPrisma className="text-white" /> },
  { name: "Postgres", icon: <SiPostgresql className="text-blue-300" /> },
  { name: "AWS", icon: <FaAws className="text-orange-400" /> },
  { name: "Git", icon: <SiGit className="text-red-500" /> },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-950 text-white relative">
      <div className="max-w-5xl mx-auto px-4">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Stack Tecnológico</h2>
            <div className="h-1 w-20 bg-cyan-500 mx-auto rounded-full"></div>
          </div>
        </FadeIn>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <FadeIn key={index} delay={index * 0.1} className="h-full">
              <div 
                className="group bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex flex-col items-center justify-center hover:border-cyan-500/50 hover:bg-slate-800 transition-all duration-300 hover:-translate-y-1 h-full"
              >
                <div className="text-4xl mb-3 opacity-70 group-hover:opacity-100 transition-opacity">
                  {skill.icon}
                </div>
                <span className="font-medium text-slate-300 group-hover:text-white">{skill.name}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}