import { ExternalLink, Github, Calendar, Users, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import projectMoukhayam from "@/assets/project-moukhayam.jpg"
import projectTirage from "@/assets/project-tirage.jpg"

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Application de Gestion des Inscriptions",
      subtitle: "Moukhayam Management System",
      description: "Système complet de gestion des inscriptions pour un moukhayam (camp d'été). Conception et développement de l'analyse, base de données et interface utilisateur.",
      image: projectMoukhayam,
      technologies: ["Laravel", "React", "Inertia.js", "MySQL", "TailwindCSS"],
      features: [
        "Système d'inscription complet",
        "Gestion des participants"
      ],
      type: "Projet de Fin d'Études",
      period: "Avril 2025 – Septembre 2025",
      category: "Application Web",
      githubLink: "https://github.com/Nassi-BAK/moukhayame"
    },
    {
      id: 2,
      title: "Application de Tirage au Sort",
      subtitle: "Summer Lottery System",
      description: "Système de tirage au sort pour l'estivage avec interface administrateur pour lancer les tirages et afficher les gagnants en temps réel.",
      image: projectTirage,
      technologies: ["Laravel", "React", "MySQL", "JavaScript", "CSS"],
      features: [
        "Système de tirage aléatoire",
        "Interface admin intuitive",
        "Affichage des gagnants",
        "Gestion des participants"
      ],
      type: "Projet Professionnel",
      period: "Avril 2025 – Septembre 2025",
      category: "Application Web",
      githubLink: "https://github.com/Nassi-BAK/TIRAGE",
      link: "https://estivage.foshalieutis.ma/"
    }
  ]

  const stats = [
    { icon: Calendar, label: "Mois d'expérience", value: "6+" },
    { icon: Award, label: "Projets réalisés", value: "2" },
    { icon: Users, label: "Technologies maîtrisées", value: "10+" }
  ]

  return (
    <section id="projects" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Mes <span className="text-gradient">Projets</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez les projets sur lesquels j'ai travaillé durant ma formation et mes stages
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => {
            const StatIcon = stat.icon
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-4">
                  <StatIcon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            )
          })}
        </div>

        {/* Projects Grid */}
        <div className="space-y-16">
          {projects.map((project, index) => (
            <div key={project.id} className={`flex flex-col lg:flex-row items-center gap-12 ${
              index % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}>
              
              {/* Project Image */}
              <div className="lg:w-1/2">
                <div className="project-card rounded-xl overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 md:h-80 object-cover"
                  />
                </div>
              </div>

              {/* Project Content */}
              <div className="lg:w-1/2 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                      {project.type}
                    </span>
                    <span className="text-sm text-muted-foreground">{project.period}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">{project.title}</h3>
                  <p className="text-lg text-primary font-medium mb-4">{project.subtitle}</p>
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                </div>

                {/* Features */}
                <div>
                  <h4 className="font-semibold mb-3">Fonctionnalités principales :</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                        <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="font-semibold mb-3">Technologies utilisées :</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="px-3 py-1 bg-gradient-skill rounded-md text-sm font-medium border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  <Button className="gradient-bg hover:shadow-primary transition-all duration-300">
                    <a href={project.githubLink}><Github className="h-4 w-4 mr-2" /></a>
                    Voir le code
                  </Button>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
  <Button variant="outline" className="hover-lift flex items-center">
    <ExternalLink className="h-4 w-4 mr-2" />
    Voir le projet
  </Button>
</a>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Intéressé par mon travail ? N'hésitez pas à me contacter !
          </p>
          <Button 
            size="lg" 
            className="gradient-bg hover:shadow-primary transition-all duration-300"
            onClick={() => {
              const element = document.getElementById('contact')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Discutons de votre projet
          </Button>
        </div>
      </div>
    </section>
  )
}