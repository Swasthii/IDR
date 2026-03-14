export default function Community() {
  const audiences = [
    {
      title: 'Enterprise Organizations',
      description: 'Large-scale security programs, compliance management, and strategic risk governance for complex enterprises.',
    },
    {
      title: 'Government & Public Sector',
      description: 'Specialized solutions for public agencies ensuring national security and citizen data protection.',
    },
    {
      title: 'Financial Services',
      description: 'Regulatory compliance, fraud prevention, and cyber resilience for banks and financial institutions.',
    },
    {
      title: 'Healthcare & Life Sciences',
      description: 'HIPAA compliance, patient data protection, and clinical system security.',
    },
    {
      title: 'Technology & Innovation',
      description: 'Rapid security integration, cloud security, and emerging technology risk assessment.',
    },
    {
      title: 'Education & Research',
      description: 'Institutional security frameworks and research data protection for academic organizations.',
    },
  ]

  return (
    <section id="community" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm">WHO WE SERVE</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2 text-balance">
            Our Community
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            We partner with diverse organizations to build a more secure digital ecosystem
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((audience) => (
            <div
              key={audience.title}
              className="bg-background border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:shadow-lg"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-primary rounded-full"></div>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{audience.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{audience.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-primary rounded-2xl p-8 md:p-12 text-primary-foreground">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { number: '50+', label: 'Countries' },
              { number: '20+', label: 'Industry Sectors' },
              { number: '1000+', label: 'Active Members' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-primary-foreground/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
