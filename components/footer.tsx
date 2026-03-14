export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-secondary-foreground rounded-lg flex items-center justify-center">
                <span className="text-secondary font-bold text-lg">I</span>
              </div>
              <h3 className="text-lg font-bold">IDR</h3>
            </div>
            <p className="text-sm text-secondary-foreground/80">
              Institute of Digital Risk - Leading digital risk innovation and resilience.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-secondary-foreground">Solutions</h4>
            <ul className="space-y-2 text-sm">
              {['Digital Resilience', 'Governance & Compliance', 'Innovation & Research'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-secondary-foreground">Company</h4>
            <ul className="space-y-2 text-sm">
              {['About Us', 'Blog', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-secondary-foreground">Legal</h4>
            <ul className="space-y-2 text-sm">
              {['Privacy Policy', 'Terms of Service', 'Compliance', 'Security'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-secondary-foreground/80">
              © 2024 Institute of Digital Risk. All rights reserved.
            </p>
            <div className="flex gap-6">
              {['Twitter', 'LinkedIn', 'GitHub'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-sm text-secondary-foreground/80 hover:text-secondary-foreground transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
