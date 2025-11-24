
const Footer = () => {
    return (
        <footer id="contact" className="border-t border-black/20 dark:border-white/10 mt-10">
            <div className="max-w-6xl mx-auto px-6 py-8 text-center text-sm text-gray-500">
                <p className="flex items-center justify-center gap-2">
                    Designed & Developed with

                    {/* Red SVG Heart */}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="text-red-500"
                    >
                        <path d="M12 21s-6.7-4.35-9.33-8.28C.87 9.37 2.54 5 6.5 5c2.04 0 3.54 1.23 5.5 3.09C13.96 6.23 15.46 5 17.5 5c3.96 0 5.63 4.37 3.83 7.72C18.7 16.65 12 21 12 21z" />
                    </svg>
                    <span className="text-gray-600">& Made with AI</span>
                </p>

            </div>
        </footer>


    )
}

export default Footer
