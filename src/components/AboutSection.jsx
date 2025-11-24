import { ArrowRight } from "lucide-react";

const AboutSection = () => {
    return (
        <section className="relative mt-10 flex items-center justify-center px-6 text-gray-700 dark:text-white overflow-hidden">
            {/* Soft Premium Glows */}
            {/* <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-pink-500/10 rounded-full blur-3xl" /> */}

            <div className="relative max-w-5xl text-center">
                {/* Top Badge */}
                {/* <p className="text-sm tracking-widest text-orange-400 font-semibold uppercase">
                    Welcome to my creative space
                </p> */}

                {/* Main Heading */}
                <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                    Designing <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Premium</span>
                    <br className="hidden sm:block" /> Web Experiences
                </h1>

                {/* Description */}
                <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
                    Developing Full-Stack web applications, using cutting-edge technologies with a strong focus on user experience and performance.
                </p>

                {/* CTA Buttons */}
                <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="group inline-flex items-center justify-center gap-2 rounded-full text-white bg-gradient-to-r from-orange-500 to-pink-500 px-8 py-3 text-sm font-semibold tracking-wide shadow-lg hover:brightness-110 transition">
                        View Work
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <button className="rounded-full border border-black/50 dark:border-white/20 px-8 py-3 text-sm font-medium text-gray-700 dark:text-white/80 hover:bg-white/5 backdrop-blur-sm transition">
                        Let's Talk
                    </button>
                </div>
            </div>
        </section>
    )
}

export default AboutSection
