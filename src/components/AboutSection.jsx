// components/AboutSection.tsx
export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full py-16 md:py-24 bg-[#0b0b0b] text-white px-6 md:px-12"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-10">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            About Me
          </h2>

          <p className="text-gray-300 leading-relaxed text-sm sm:text-base max-w-3xl mx-auto">
            I’m <span className="text-white font-semibold">Rakesh Roy</span>,
            a passionate{" "}
            <span className="text-orange-400 font-semibold">
              Frontend Developer
            </span>{" "}
            who enjoys creating fast, modern and visually clean web applications.
            I love building user-focused interfaces, solving real-life problems, 
            and working with technologies that push creativity & performance.
          </p>
        </div>

        {/* Skills */}
        <div className="flex flex-col gap-6">

          {/* Skills heading */}
          <h3 className="text-xl sm:text-2xl font-semibold text-center md:text-left">
            Skills & Technologies
          </h3>

          {/* Skill Badges — responsive wrap */}
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            {[
              "JavaScript",
              "TypeScript",
              "React",
              "Next.js",
              "Node.js",
              "Express.js",
              "MongoDB",
              "TailwindCSS",
              "Prisma",
              "Git & GitHub",
            ].map((skill) => (
              <span
                key={skill}
                className="
                  px-4 py-1.5 
                  bg-white/10 text-white rounded-full 
                  border border-white/20 text-xs sm:text-sm 
                  backdrop-blur 
                  hover:bg-white/20 transition
                "
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
