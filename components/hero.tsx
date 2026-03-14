export default function Hero() {
  return (
    <section
      id="home"
      className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-balance">
              Leading Innovation in
              <span className="text-primary block mt-2">Digital Risk Management</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Empowering organizations with cutting-edge cybersecurity solutions and digital resilience strategies
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors text-base">
              Explore Solutions
            </button>
            <button className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/5 transition-colors text-base">
              Learn More
            </button>
          </div>

          <div className="pt-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { number: '500+', label: 'Organizations Served' },
              { number: '99.9%', label: 'Uptime Guarantee' },
              { number: '24/7', label: 'Expert Support' },
            ].map((stat) => (
              <div key={stat.label} className="space-y-2">
                <div className="text-3xl font-bold text-primary">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
