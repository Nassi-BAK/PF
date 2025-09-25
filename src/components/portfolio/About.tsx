import { GraduationCap, Trophy, Heart } from "lucide-react"

export default function About() {
  const education = [
    {
      title: "Formation en Intelligence Artificielle",
      period: "2025 - en cours",
      description: "Approfondissement des technologies IA et Machine Learning"
    },
    {
      title: "Diplôme Technicien Spécialisé",
      subtitle: "Développement Digital",
      institution: "ISTA – Casablanca",
      period: "2023 - 2025",
      description: "Formation complète en développement web full-stack"
    },
    {
      title: "Baccalauréat Sciences Physiques",
      period: "2021 - 2022",
      description: "Formation scientifique solide"
    }
  ]

  const languages = [
    { name: "Arabe", level: "Langue maternelle" },
    { name: "Français", level: "Connaissance professionnelle" },
    { name: "Anglais", level: "Connaissance de base" }
  ]

  const interests = [
    { icon: "🍳", name: "Cuisine" },
    { icon: "🎵", name: "Musique" },
    { icon: "💻", name: "Nouvelles technologies" }
  ]

  return (
    <section id="about" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            À propos de <span className="text-gradient">moi</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Développeuse passionnée, toujours en apprentissage et prête à relever de nouveaux défis
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Formation */}
          <div className="space-y-6">
            <div className="flex items-center mb-6">
              <GraduationCap className="h-6 w-6 text-primary mr-3" />
              <h3 className="text-xl font-semibold">Formation</h3>
            </div>
            <div className="space-y-6">
              {education.map((item, index) => (
                <div key={index} className="skill-card p-4 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                  {item.subtitle && (
                    <p className="text-sm font-medium text-primary mb-1">{item.subtitle}</p>
                  )}
                  {item.institution && (
                    <p className="text-sm text-muted-foreground mb-1">{item.institution}</p>
                  )}
                  <p className="text-sm text-muted-foreground mb-2">{item.period}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Langues */}
          <div className="space-y-6">
            <div className="flex items-center mb-6">
              <Trophy className="h-6 w-6 text-primary mr-3" />
              <h3 className="text-xl font-semibold">Langues</h3>
            </div>
            <div className="space-y-4">
              {languages.map((lang, index) => (
                <div key={index} className="skill-card p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-sm text-muted-foreground">{lang.level}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Centres d'intérêt */}
          <div className="space-y-6">
            <div className="flex items-center mb-6">
              <Heart className="h-6 w-6 text-primary mr-3" />
              <h3 className="text-xl font-semibold">Centres d'intérêt</h3>
            </div>
            <div className="space-y-4">
              {interests.map((interest, index) => (
                <div key={index} className="skill-card p-4 rounded-lg">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">{interest.icon}</span>
                    <span className="font-medium">{interest.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quote */}
        <div className="mt-16 text-center">
          <blockquote className="text-lg italic text-muted-foreground max-w-3xl mx-auto">
            "Développeuse Web Full-Stack passionnée, fraîchement diplômée en développement web 
            et toujours en apprentissage. J'aime concevoir des solutions performantes et modernes."
          </blockquote>
        </div>
      </div>
    </section>
  )
}