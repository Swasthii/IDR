'use client'

import { useState } from 'react'

const services = [
  {
    id: 'resilience',
    title: 'Digital Resilience',
    description: 'Build robust systems that withstand cyber threats and maintain continuity during incidents. Our comprehensive resilience frameworks ensure your organization bounces back stronger.',
    highlights: ['Risk Assessment', 'Recovery Planning', 'Incident Response', 'Business Continuity'],
  },
  {
    id: 'governance',
    title: 'Governance & Compliance',
    description: 'Navigate complex regulatory landscapes with confidence. We help you establish frameworks that meet standards like ISO 27001, NIST, and industry-specific requirements.',
    highlights: ['Policy Development', 'Compliance Audits', 'Risk Management', 'Regulatory Navigation'],
  },
  {
    id: 'innovation',
    title: 'Innovation & Research',
    description: 'Stay ahead of emerging threats with our cutting-edge research and innovation initiatives. Access the latest threat intelligence and security advancements.',
    highlights: ['Threat Intelligence', 'Security Research', 'Technology Evaluation', 'Innovation Labs'],
  },
]

export default function Services() {
  const [activeService, setActiveService] = useState('resilience')

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm">OUR SERVICES</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2 text-balance">
            Core Service Pillars
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Comprehensive solutions designed to address every aspect of digital risk
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => setActiveService(service.id)}
              className={`text-left p-6 rounded-xl border-2 transition-all ${
                activeService === service.id
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-card hover:border-primary/50'
              }`}
            >
              <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className={`text-sm leading-relaxed ${
                activeService === service.id
                  ? 'text-foreground'
                  : 'text-muted-foreground'
              }`}>
                {service.description}
              </p>

              <div className="mt-6 space-y-2">
                {service.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className={`text-sm font-medium flex items-center gap-2 ${
                      activeService === service.id
                        ? 'text-primary'
                        : 'text-muted-foreground'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    {highlight}
                  </div>
                ))}
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 bg-primary/5 border border-primary/20 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Personalized Approach</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We understand that every organization is unique. Our services are tailored to your specific industry, size, and risk profile. We work as an extension of your team to deliver measurable results.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Proven Track Record</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our solutions have helped organizations across sectors reduce risk, achieve compliance, and build security-first cultures. From startups to Fortune 500 companies, we deliver impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
