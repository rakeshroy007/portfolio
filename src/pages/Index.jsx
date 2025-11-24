import AboutSection from "../components/AboutSection"
import Footer from "../components/Footer"
import Header from "../components/Header"
import HeroSection from "../components/HeroSection"
import ProjectSection from "../components/ProjectSection"
import ProjectSection2 from "../components/ProjectSection2"

const Index = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-200 via-gray-300 to-gray-200 text-gray-900 dark:from-[#0b0f2a] dark:via-[#0f1438] dark:to-[#050716] dark:text-gray-200 transition-colors duration-500">
            <Header />
            <AboutSection />
            <HeroSection />
            {/* <ProjectSection /> */}
            <ProjectSection2 />
            <Footer />
        </div>
    )
}

export default Index
