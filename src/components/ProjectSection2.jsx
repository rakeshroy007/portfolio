
import aiInterview from "../assets/ai-interview.png";
import MysteryMessage from "../assets/mystery-message.png";
import TrexFi from "../assets/trex-fi.png";
import { ExternalLink } from "lucide-react";

const ProjectSection2 = () => {
    const projects = [
        {
            title: "Trex-Fi – Personal Finance Tracker",
            image: TrexFi,
            live: "https://trex-fi.vercel.app/",
            github: "https://github.com/rakeshroy007/TrexFi",
            techStack: ["Next.js", "Inngest", "Prisma", "Tailwind CSS", "node mailer"],
        },
        {
            title: "Mystery Messages – Anonymous Messaging Web App",
            image: MysteryMessage,
            live: "https://mystery-messages-me.vercel.app/",
            github: "https://github.com/rakeshroy007/Mystery-Messages",
            techStack: ["Next.js", "TypeScript", "AI Suggestions", "Tailwind CSS", "MongoDB", "nodemailer"],
        },
        {
            title: "AI Mock Interview Platform",
            image: aiInterview,
            live: "https://ai-mockify.vercel.app/",
            github: "https://github.com/rakeshroy007/AI-Interview-Mocker",
            techStack: ["Next.js", "Drizzle ORM", "Tailwind CSS", "react-hook"],
        },
        {
            title: "Coming Soon",
            // live: "https://.vercel.app/",
            // github: "https://github.com/rakeshroy007/",
            techStack: ["Upcoming", "Next", "Ongoing"],
        },
    ];

    return (
        <section id="work" className="max-w-6xl mx-auto px-6 py-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-12 text-center tracking-tight">
                <span className="relative bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
                    My Projects
                    <span className="absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-indigo-400 to-cyan-400 rounded-full"></span>
                </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {projects.map((project, i) => (
                    <div
                        key={i}
                        className="bg-gradient-to-b from-[#1a1f3c] to-[#0c1024] rounded-2xl p-6 shadow-xl border border-white/5 flex flex-col"
                    >
                        {/* Project Image */}
                        <div className="w-full rounded-xl overflow-hidden mb-6 border border-white/10 relative h-48">
                            {project.image ? (
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#ff8142]/50 to-[#ff8142]/20">
                                    <div className="text-center">
                                        <p className="text-[#ff8142]/90 font-bold text-xl mb-1">Coming Soon</p>
                                        <p className="text-muted-foreground text-white/60 text-xs">
                                            Stay tuned for updates
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>


                        {/* Project Title */}
                        <h3 className="text-lg font-semibold text-white tracking-wide mb-4">
                            {project.title}
                        </h3>

                        {/* Tech Stack */}
                        {project.techStack && (
                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.techStack.slice(0, 3).map((tech) => (
                                    <span
                                        key={tech}
                                        className="text-xs px-3 py-1 text-white/90 rounded-full border border-dashed border-white/20"
                                    >
                                        {tech}
                                    </span>
                                ))}
                                {project.techStack.length > 3 && (
                                    <span className="text-xs font-rubik text-[#d15f2a] dark:text-muted-foreground px-2.5 py-1">
                                        +{project.techStack.length - 3}
                                    </span>
                                )}
                            </div>
                        )}

                        {/* Push actions to bottom */}
                        <div className="mt-auto pt-4 border-t border-white/10">
                            <div className="flex justify-between items-center text-sm text-white/70">
                                {project.live && (
                                    <a
                                        href={project.live || "#"}
                                        className="flex items-center gap-2 hover:text-white transition group"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                    </a>
                                )}

                                {project.github && (

                                    <a
                                        href={project.github}
                                        className="flex items-center gap-2 hover:text-white transition group"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18"
                                            height="18"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            className="opacity-70 group-hover:opacity-100"
                                        >
                                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                                        </svg>
                                    </a>
                                )}

                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default ProjectSection2
