import { FaLinkedin } from "react-icons/fa";
import { SiGithub } from "react-icons/si";

const GITHUB_URL = "https://github.com/davidivankov";
const LINKEDIN_URL = "https://www.linkedin.com/in/david-ivankov/";

export const socialLinks = [
  {
    name: "GitHub",
    href: GITHUB_URL,
    description: "View my code, repositories and project work.",
    icon: SiGithub,
  },
  {
    name: "LinkedIn",
    href: LINKEDIN_URL,
    description: "Connect with me and follow my professional updates.",
    icon: FaLinkedin,
  },
] as const;
