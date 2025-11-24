
import aiInterview from "../assets/ai-interview.png";
import MysteryMessage from "../assets/mystery-message.png";
import TrexFi from "../assets/trex-fi.png";


const ProjectSection = () => {
    const projects = [
    {
      title: "Trex-Fi – Personal Finance Tracker",
      desc: "A modern finance tracking app built with Next.js, Prisma, Clerk, and Tailwind. It helps users track income, expenses, budgets, and accounts.",
      image: TrexFi,
    },
    {
      title: "Mystery Messages – Anonymous Messaging Web App",
      desc: "A fun platform where users can send anonymous messages using unique links. Built using Next.js, TypeScript, MongoDB, and AI-based suggestions.",
      image: MysteryMessage,
      github: "https://github.com/",
    },
    {
      title: "AI Mock Interview Platform",
      desc: "A full-stack AI-powered mock interview system that generates intelligent interview questions, evaluates answers, and gives structured performance insights.",
      image: aiInterview,
      github: "https://github.com/",
    },
  ];

    return (
        <section id="work" className="max-w-6xl mx-auto px-6 py-16">
            <h3 className="text-2xl font-semibold mb-10 text-center">
                My Projects
            </h3>

            <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((p, i) => (
                    <div
                        key={i}
                        className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:scale-[1.02] transition shadow-lg hover:shadow-xl" >
                        {/* Screenshot */}
                        <div className="w-full h-48 bg-black/30">
                            <img
                                src={p.image}
                                alt={p.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Content */}
                        <div className="p-5 flex flex-col gap-3">
                            <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                            
                            {/* Buttons */}
                            <div className="mt-3">
                                <a
                                    href={p.github}
                                    target="_blank"
                                    className=" inline-block w-full text-center bg-orange-500 text-black py-2 rounded-md font-medium hover:bg-orange-600 transition"
                                >
                                    View on GitHub
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default ProjectSection
