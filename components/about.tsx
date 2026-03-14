export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <span className="text-primary font-semibold text-sm">WHO WE ARE</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2 text-balance">
                Transforming Digital Risk Into Strategic Advantage
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              The Institute of Digital Risk is a forward-thinking organization dedicated to advancing cybersecurity awareness, innovation, and best practices across industries. We combine expertise, technology, and community to build a more resilient digital future.
            </p>

            <div className="space-y-4 pt-4">
              {[
                'Industry-leading expertise and certifications',
                'Proactive threat intelligence and research',
                'Community-driven approach to problem solving',
                'Continuous innovation and adaptation',
              ].map((item) => (
                <div key={item} className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary-foreground text-xs font-bold">✓</span>
                  </div>
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary/5 rounded-2xl p-8 border border-primary/20 min-h-96 flex flex-col justify-center">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To empower organizations and individuals with the knowledge, tools, and community support needed to navigate the complex landscape of digital risk and cybersecurity.
                </p>
              </div>
              <div className="pt-6 border-t border-primary/20">
                <h3 className="text-2xl font-bold text-foreground mb-2">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  A world where digital innovation thrives with confidence, protected by informed decisions and collaborative defense strategies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
