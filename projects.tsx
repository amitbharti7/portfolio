export default function Projects() {
  const projects = [
    {
      title: "Laptop Analysis & Price Prediction",
      description:
        "Built a comprehensive data analysis project on 10,000+ laptop records using Python (Pandas, NumPy). Engineered features, performed statistical analysis, and developed a regression model achieving 85%+ accuracy for price/rating prediction.",
      tags: ["Python", "Pandas", "NumPy", "Machine Learning", "Regression"],
      highlights: ["10,000+ records analyzed", "85%+ model accuracy", "Feature engineering"],
    },
    {
      title: "ML for Crop Yield Prediction Research",
      description:
        "Authored and presented a technical review paper at Shaastrarth-2024 International Conference. Conducted extensive literature review of 50+ academic papers on machine learning algorithms for agricultural data, with focus on Random Forest and time-series analysis.",
      tags: ["Research", "Machine Learning", "Agriculture", "Random Forest"],
      highlights: ["50+ papers reviewed", "Conference presentation", "Algorithm analysis"],
    },
  ]

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-foreground">Featured Projects</h2>
        <div className="grid gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition">
              <h3 className="text-2xl font-bold text-foreground mb-3">{project.title}</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">{project.description}</p>

              <div className="mb-4">
                <p className="text-sm font-semibold text-foreground/60 mb-2">Key Highlights:</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.highlights.map((highlight, idx) => (
                    <span key={idx} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 bg-muted text-muted-foreground rounded text-sm">
                    {tag}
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
