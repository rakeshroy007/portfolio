// components/ProjectSection.tsx
export default function ProjectSection() {
  const projects = [
    {
      title: "Trex-Fi – Personal Finance Tracker",
      desc: "A modern finance tracking app built with Next.js, Prisma, Clerk, and Tailwind. It helps users track income, expenses, budgets, and accounts.",
      image: "/trex-fi.png", // replace with your real screenshot
      github: "https://github.com/",
    },
    {
      title: "Mystery Messages – Anonymous Messaging Web App",
      desc: "A fun platform where users can send anonymous messages using unique links. Built using Next.js, TypeScript, MongoDB, and AI-based suggestions.",
      image: "/mystery-message.png",
      github: "https://github.com/",
    },
    {
      title: "AI Mock Interview Platform",
      desc: "A full-stack AI-powered mock interview system that generates intelligent interview questions, evaluates answers, and gives structured performance insights.",
      image: "/ai-interview.png",
      github: "https://github.com/",
    },
  ];

  return (
    <section
      id="projects"
      className="w-full py-16 md:py-24 bg-[#0b0b0b] text-white px-6 md:px-12 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            My Projects
          </h2>
          <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto">
            Here are some of the best projects I’ve worked on — focusing on
            frontend, fullstack development, and clean UI/UX.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div
              key={i}
              className="
                bg-white/5 border border-white/10
                rounded-xl overflow-hidden
                hover:scale-[1.02] transition
                shadow-lg hover:shadow-xl
              "
            >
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
                <p className="text-gray-300 text-sm leading-relaxed">
                  {p.desc}
                </p>

                {/* Buttons */}
                <div className="mt-3">
                  <a
                    href={p.github}
                    target="_blank"
                    className="
                      inline-block w-full text-center
                      bg-orange-500 text-black
                      py-2 rounded-md font-medium
                      hover:bg-orange-600 transition
                    "
                  >
                    View on GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
