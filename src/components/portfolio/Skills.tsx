import { 
  Code, 
  Database, 
  Globe, 
  Smartphone, 
  Server, 
  GitBranch, 
  Layers,
  Settings,
  Terminal,
  Palette
} from "lucide-react"

export default function Skills() {
  const skillCategories = [
    {
      title: "Front-End",
      icon: Globe,
      color: "text-blue-500",
      skills: [
        { name: "HTML", icon: Code, level: 90 },
        { name: "CSS", icon: Palette, level: 85 },
        { name: "TailwindCSS", icon: Palette, level: 90 },
        { name: "React", icon: Layers, level: 85 }
      ]
    },
    {
      title: "Back-End",
      icon: Server,
      color: "text-green-500",
      skills: [
        { name: "PHP", icon: Code, level: 80 },
        { name: "Laravel", icon: Server, level: 85 },
        { name: "REST API", icon: Settings, level: 80 },
        { name: "Inertia.js", icon: Layers, level: 75 }
      ]
    },
    {
      title: "Base de données",
      icon: Database,
      color: "text-purple-500",
      skills: [
        { name: "MySQL", icon: Database, level: 85 },
        { name: "MongoDB", icon: Database, level: 70 }
      ]
    },
    {
      title: "Outils & Gestion",
      icon: GitBranch,
      color: "text-orange-500",
      skills: [
        { name: "Git/GitHub", icon: GitBranch, level: 80 },
        { name: "Jira", icon: Settings, level: 75 },
        { name: "Postman", icon: Settings, level: 80 },
        { name: "VS Code", icon: Terminal, level: 90 }
      ]
    }
  ]

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Mes <span className="text-gradient">Compétences</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Technologies et outils que j'utilise pour créer des solutions web modernes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const CategoryIcon = category.icon
            return (
              <div key={categoryIndex} className="skill-card p-6 rounded-xl">
                <div className="flex items-center mb-6">
                  <div className={`p-3 rounded-lg bg-gradient-primary/10 mr-4`}>
                    <CategoryIcon className={`h-6 w-6 ${category.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => {
                    const SkillIcon = skill.icon
                    return (
                      <div key={skillIndex} className="group">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center">
                            <SkillIcon className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span className="text-sm font-medium">{skill.name}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">{skill.level}%</span>
                        </div>
                        
                        <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                          <div 
                            className="h-full bg-gradient-primary transition-all duration-1000 ease-out rounded-full"
                            style={{ 
                              width: `${skill.level}%`,
                              animation: `slideIn 1s ease-out ${skillIndex * 0.1}s both`
                            }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Additional Skills */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold mb-8">Technologies supplémentaires</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {['Axios', 'Laravel Breeze', 'Authentication & Roles', 'Responsive Design', 'API Integration'].map((tech, index) => (
              <span 
                key={index} 
                className="px-4 py-2 bg-gradient-skill rounded-full text-sm font-medium border border-border hover:shadow-secondary transition-all duration-300 hover-lift"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}