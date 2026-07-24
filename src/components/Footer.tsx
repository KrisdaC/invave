import Link from "next/link";
import {
  FacebookIcon,
  InstagramIcon,
  VimeoIcon,
} from "@/components/icons/SocialIcons";

function getCurrentYear() {
  return new Date().getFullYear();
}

export default function Footer({
  aboutText,
  email,
  socialVimeoUrl,
  socialInstagramUrl,
  socialFacebookUrl,
}: {
  aboutText: string;
  email: string;
  socialVimeoUrl: string;
  socialInstagramUrl: string;
  socialFacebookUrl: string;
}) {
  const socialLinks = [
    { label: "Vimeo", href: socialVimeoUrl, Icon: VimeoIcon },
    { label: "Instagram", href: socialInstagramUrl, Icon: InstagramIcon },
    { label: "Facebook", href: socialFacebookUrl, Icon: FacebookIcon },
  ];

  return (
    <footer className="w-full">
      <div className="bg-[#141519]">
        <div className="mx-auto max-w-[1700px] px-8 py-16 lg:px-20 lg:py-24">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            <div>
              <h3 className="mb-6 text-xs font-bold tracking-[0.25em] text-white">
                EDGE&apos;S PRODUCTION
              </h3>
              <ul className="space-y-2 font-serif text-white/70">
                <li>
                  <Link href="/portfolio" className="transition-colors hover:text-white">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="transition-colors hover:text-white">
                    About Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-6 text-xs font-bold tracking-[0.25em] text-white">
                ABOUT
              </h3>
              <p className="mb-6 font-serif leading-relaxed text-white/70">
                {aboutText}
              </p>
              <ul className="flex items-center gap-3">
                {socialLinks.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-8 w-8 items-center justify-center bg-white text-black transition-opacity hover:opacity-80"
                    >
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-6 text-xs font-bold tracking-[0.25em] text-white">
                CONTACT US
              </h3>
              <p className="font-serif text-white/70">Email: {email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black py-6">
        <p className="text-center font-serif text-sm text-white/60">
          © {getCurrentYear()} Invave, All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
