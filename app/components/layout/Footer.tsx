import { InstagramIcon, TikTokIcon, FacebookIcon } from "@/app/components/icons/SocialIcons";
import NewsletterSignup from "@/app/components/sections/NewsletterSignup";

const quickLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Locations", href: "#locations" },
  { label: "About", href: "#experience" },
  { label: "Franchise", href: "#" },
  { label: "Careers", href: "#" },
];

const socialLinks = [
  { Icon: InstagramIcon, label: "Instagram", href: "https://instagram.com/nobibi" },
  { Icon: TikTokIcon, label: "TikTok", href: "https://tiktok.com/@nobibi" },
  { Icon: FacebookIcon, label: "Facebook", href: "https://facebook.com/nobibi" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div>
            <span className="font-display text-2xl font-bold text-cream block mb-3">
              nobibi
            </span>
            <p className="font-body text-caption text-cream/50 leading-relaxed">
              Asian-inspired artisan desserts, handcrafted with love in Southern California.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-cream mb-4">
              Explore
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-caption text-cream/60 hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <NewsletterSignup />
          </div>

          {/* Social */}
          <div>
            <h3 className="font-display text-lg font-semibold text-cream mb-4">
              Follow Us
            </h3>
            <div className="flex gap-4 mb-6">
              {socialLinks.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-cream/70 hover:bg-purple hover:text-white transition-all duration-300"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <div className="flex gap-3">
              <span className="inline-block px-4 py-2 rounded-lg bg-white/10 text-cream/50 text-xs font-medium">
                App Store
              </span>
              <span className="inline-block px-4 py-2 rounded-lg bg-white/10 text-cream/50 text-xs font-medium">
                Google Play
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-caption text-cream/40 font-body">
          <p>&copy; 2026 Nobibi. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cream/70 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cream/70 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
