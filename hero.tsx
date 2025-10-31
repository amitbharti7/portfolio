"use client"

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary/5 to-background pt-20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4 text-balance">
          Data Analyst & Python Developer
        </h1>
        <p className="text-xl md:text-2xl text-foreground/60 mb-8 text-balance">
          Transforming data into actionable insights through analysis, visualization, and machine learning
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition"
          >
            View My Work
          </button>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="border border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/10 transition"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </section>
  )
}
