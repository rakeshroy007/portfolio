import { useEffect, useState } from "react";

const Header = () => {
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem("theme") === 'dark';
    });

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [darkMode])

    return (
        <header className="sticky top-4 z-50 px-4">
            <div className="max-w-6xl mx-auto bg-white/60 border-gray-300 dark:bg-white/10 dark:border-gray-100/20 backdrop-blur-md dark:backdrop-blur-sm shadow-[0_0_20px_rgba(112,100,240,0.2)] border md:rounded-full px-4 md:px-10 py-5 mx-auto flex justify-between items-center">
                <h1 className="text-2xl lg:text-[26px] font-extrabold">
                    rakesh<span className="text-blue-500 dark:text-green-400">Roy</span>.
                </h1>

                <div className="flex items-center">
                    <nav className="hidden md:block space-x-8 text-[16px]">
                        <a href="mailto:royrakesh4321@gmail.com?subject=Contact from Portfolio">
                            <button className="rounded-full border border-black/30 bg-white-100 text-gray-900
                            hover:bg-gray-200 px-6 py-2 text-[0.65rem] font-bold uppercase tracking-[0.45em] transition-colors
                            dark:bg-white-100 dark:text-white/90
                            dark:hover:bg-gray-700 dark:border-white/30 cursor-pointer">
                                Contact
                            </button>
                        </a>
                    </nav>
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="ml-8 border border-black/20 hover:border-gray-400/50 hover:bg-gray-300/50 dark:border-gray-100/10 dark:hover:border-gray-100/20 dark:hover:bg-gray-200/10 transition-colors rounded-md p-1.5 cursor-pointer"
                    >
                        {darkMode ? (
                            // SUN ICON (Light Mode)
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="4"></circle>
                                <path d="M12 2v2"></path>
                                <path d="M12 20v2"></path>
                                <path d="m4.93 4.93 1.41 1.41"></path>
                                <path d="m17.66 17.66 1.41 1.41"></path>
                                <path d="M2 12h2"></path>
                                <path d="M20 12h2"></path>
                                <path d="m6.34 17.66-1.41 1.41"></path>
                                <path d="m19.07 4.93-1.41 1.41"></path>
                            </svg>
                        ) : (
                            // MOON ICON (Dark Mode)
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"></path>
                            </svg>
                        )}
                    </button>
                </div>
            </div>
        </header>
    )
}

export default Header
