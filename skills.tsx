export default function Skills() {
  const skillCategories = [
    {
      category: "Programming Languages",
      skills: ["Python", "C", "SQL"],
    },
    {
      category: "Data Science & Analytics",
      skills: [
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
        "Statistical Analysis",
        "Data Cleaning",
        "Feature Engineering",
      ],
    },
    {
      category: "Machine Learning",
      skills: ["Regression Modeling", "Random Forest", "Time-Series Analysis", "ML Principles"],
    },
    {
      category: "Core Competencies",
      skills: ["Data Manipulation", "Data Visualization", "Problem Solving", "Research", "Independent Learning"],
    },
  ]

  return (
    <section id="skills" className="py-20 bg-card">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-foreground">Skills & Expertise</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary/20 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
