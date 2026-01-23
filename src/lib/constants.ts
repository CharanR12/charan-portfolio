export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/charan-ragupathi",
    icon: "linkedin",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/charannn.r/",
    icon: "instagram",
  },
  {
    name: "Gmail",
    href: "mailto:ragupathicharan@gmail.com",
    icon: "mail",
  },
];

export const DESIGNER_TEXT = "DESIGNER";

export const SITE_CONFIG = {
  title: "Creative Designer Portfolio",
  description: "A stunning portfolio showcasing creative design work",
  author: "Designer",
};
