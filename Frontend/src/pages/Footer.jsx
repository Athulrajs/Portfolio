import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const links = [
  { label: "GitHub", href: "https://github.com/Athulrajs", Icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/athul-raj-83388335b/", Icon: FaLinkedin },
  { label: "Email", href: "mailto:athulrajsofficial@gmail.com", Icon: FaEnvelope },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 md:flex-row">
        <p className="text-center text-sm text-muted md:text-left">© {new Date().getFullYear()} Athul Raj. All rights reserved.</p>
        <div className="flex items-center gap-6">
          {links.map(({ label, href, Icon }) => (
            <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel={label === "Email" ? undefined : "noopener noreferrer"} aria-label={label === "Email" ? "Email Athul Raj" : label} className="inline-flex items-center gap-2 text-muted transition hover:-translate-y-1 hover:text-lime-500">
              <Icon size={22} />
              {label === "Email" && <span className="text-sm">athulrajsofficial@gmail.com</span>}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
