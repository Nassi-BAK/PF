import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import profileImage from "@/assets/profile-photo.jpg"

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="min-h-screen flex items-center hero-section">
      <div className="container mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          
          {/* Left Content */}
          <div className="lg:w-1/2 mb-12 lg:mb-0 animate-fade-up">
            <div className="mb-6">
              <span className="text-primary font-mono text-sm mb-2 block animate-slide-in">
                Bonjour, je suis
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                <span className="text-gradient">Nassima</span><br />
                <span className="text-foreground">Bakrime</span>
              </h1>
              <h2 className="text-xl md:text-2xl text-muted-foreground mb-6 font-medium">
                Développeuse Web Full-Stack
              </h2>
            </div>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg">
              Passionnée par le développement web moderne, je conçois des solutions performantes 
              avec <span className="text-primary font-medium">React</span>, <span className="text-primary font-medium">Laravel</span> et 
              les technologies d'IA. Toujours en apprentissage et prête à relever de nouveaux défis !
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button 
                size="lg" 
                className="gradient-bg hover:shadow-primary transition-all duration-300"
                onClick={() => scrollToSection('projects')}
              >
                Voir mes projets
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => scrollToSection('contact')}
                className="hover-lift"
              >
                Me contacter
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="hover-lift">
                <a href="https://github.com/Nassi-BAK"><Github className="h-5 w-5" /></a>
              </Button>
              <Button variant="ghost" size="icon" className="hover-lift">
                <a href="https://www.linkedin.com/in/nassima-bakrime-218839254/"><Linkedin className="h-5 w-5" /></a>
              </Button>
              <Button variant="ghost" size="icon" className="hover-lift">
                <a href="mailto:nassimabakrime@gmail.com"><Mail className="h-5 w-5" /></a>
              </Button>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-primary/20 shadow-primary animate-float">
                <img 
                  src="/image.png" 
                  alt="Nassima Bakrime - Développeuse Full-Stack"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -inset-4 bg-gradient-primary opacity-20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button 
            onClick={() => scrollToSection('about')}
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowDown className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  )
}