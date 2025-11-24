import ProfilePic from "../assets/ai-profile.png";

const HeroSection = () => {
    return (
        <section
            id="home"
            className="max-w-6xl mx-auto px-6 pt-24 pb-16 flex flex-col-reverse md:flex-row items-center gap-12 text-gray-700 dark:text-white "
        >
            {/* LEFT CONTENT */}
            <div className="flex-1">
                <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
                    Hi, I'm{" "}
                    <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        Rakesh Roy
                    </span>
                    <br />
                    A Full Stack Developer.
                </h2>

                <ul className="space-y-3 text-gray-600 dark:text-gray-400 max-w-2xl">
                    <li>• I design clean, responsive UIs and build them with React & Next.js.</li>
                    <li>• I write efficient, maintainable logic for smooth user experiences.</li>
                    <li>• I combine design with engineering to ship polished products.</li>
                </ul>

                <div className="flex flex-wrap gap-3 mt-6">
                    {["React", "Next.js", "Tailwind CSS", "MongoDB", "MySQL", "TypeScript", ].map((tech) => (
                        <span
                            key={tech}
                            className="px-4 py-1 rounded-full text-sm bg-gray-200 dark:bg-white/5 border border-dashed dark:border-white/10 border-dark backdrop-blur"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="flex-1 flex justify-center md:justify-end">
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/30 to-purple-500/30 rounded-3xl blur-2xl"></div>
                    <img
                        src={ProfilePic} 
                        alt="Rakesh Roy"
                        className="relative w-64 h-64 md:w-80 md:h-80 object-cover rounded-3xl border border-white/10 shadow-xl"
                    />
                </div>
            </div>
        </section>

    )
}

export default HeroSection
