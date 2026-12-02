import Image from "next/image"
import Logo from '@/public/images/logo.png'
import LinkedInLogo from '@/public/images/linkedin.png'

// each label links to the section with the same lowercase id
const links = ["Skills", "Experience", "Projects", "Certifications", "Contact"]

export default function NavBar() {
    return (
        <header className="sticky top-0 z-20 border-b border-black/5 bg-[#f5f5f5]/80 backdrop-blur">
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
                {/* logo */}
                <a className="h-10 w-10" href='/'>
                    <Image alt="logo" src={Logo} className="h-full w-full" />
                </a>

                <div className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
                    {links.map((link) => (
                        <a key={link} href={`#${link.toLowerCase()}`} className="transition-colors hover:text-gray-900">
                            {link}
                        </a>
                    ))}
                </div>

                <a className="h-8 w-8 transition-opacity hover:opacity-60" href='https://www.linkedin.com/in/chetan-dighole-197b80205/' target="_blank" rel="noopener noreferrer">
                    <Image alt="linkedin" className="h-full w-full" src={LinkedInLogo} />
                </a>
            </nav>
        </header>
    )
}
