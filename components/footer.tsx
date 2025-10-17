import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black text-foreground border-t border-primary/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="text-2xl font-bold">
              Olalekan <span className="text-primary">Award</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Bringing you the finest Nigerian traditional wear with modern elegance. Quality craftsmanship since 2010.
            </p>
            <div className="flex gap-4">
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-foreground/10 hover:bg-primary flex items-center justify-center transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-foreground/10 hover:bg-primary flex items-center justify-center transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-foreground/10 hover:bg-primary flex items-center justify-center transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-foreground/10 hover:bg-primary flex items-center justify-center transition-colors"
              >
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/shop" className="text-background/70 hover:text-secondary transition-colors text-muted-foreground">
                  Shop All
                </Link>
              </li>
              <li>
                <Link href="/collections" className="text-background/70 hover:text-secondary transition-colors text-muted-foreground">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-background/70 hover:text-secondary transition-colors text-muted-foreground">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-background/70 hover:text-secondary transition-colors text-muted-foreground">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-background/70 hover:text-secondary transition-colors text-muted-foreground">
                  Fashion Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Customer Service</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/contact" className="text-background/70 hover:text-secondary transition-colors text-muted-foreground">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-background/70 hover:text-secondary transition-colors text-muted-foreground">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-background/70 hover:text-secondary transition-colors text-muted-foreground">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link href="/size-guide" className="text-background/70 hover:text-secondary transition-colors text-muted-foreground">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-background/70 hover:text-secondary transition-colors text-muted-foreground">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Get In Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-background/70 leading-relaxed text-muted-foreground">
                  123 Fashion Street, Victoria Island, Lagos, Nigeria
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary flex-shrink-0" />
                <span className="text-background/70 text-muted-foreground">+234 800 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary flex-shrink-0" />
                <span className="text-background/70 text-muted-foreground">info@olalekanaweda.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">© 2025 Olalekan Award. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="text-background/70 hover:text-secondary transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-background/70 hover:text-secondary transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-background/70 hover:text-secondary transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
