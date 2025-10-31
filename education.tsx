export default function Education() {
  return (
    <section id="education" className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-foreground">Education & Certifications</h2>

        <div className="space-y-8">
          {/* Degree */}
          <div className="border-l-4 border-primary pl-6">
            <h3 className="text-2xl font-bold text-foreground">B.Tech in Information Technology</h3>
            <p className="text-foreground/60 font-semibold">Rungta College of Engineering & Technology, Bhilai</p>
            <p className="text-foreground/70 mt-2">Currently in 5th Semester</p>
          </div>

          {/* Secondary School */}
          <div className="border-l-4 border-primary pl-6">
            <h3 className="text-2xl font-bold text-foreground">Secondary School (10th)</h3>
            <p className="text-foreground/60 font-semibold">Bihar School Examination Board, Patna</p>
            <p className="text-foreground/70 mt-2">1st Division (76.4%) - 2020</p>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Certifications</h3>
            <div className="space-y-3">
              <div className="border-l-4 border-accent pl-6">
                <p className="font-semibold text-foreground">Data Science/Analytics Mentorship Program</p>
                <p className="text-foreground/70 text-sm">Pregrad | 3 Months | Completed: August 2025</p>
                <p className="text-foreground/70 text-sm mt-1">
                  Intensive program focusing on industry-level analytical workflows
                </p>
              </div>
              <div className="border-l-4 border-accent pl-6">
                <p className="font-semibold text-foreground">Certificate Course of Programming in C (Grade 'A')</p>
                <p className="text-foreground/70 text-sm">Atulya Computer Institute | 60 hours | March 2023</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
