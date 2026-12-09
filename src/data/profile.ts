export interface Profile {
  name: string;
  title: string;
  tagline: string;
  email: string;
  github: string;
  linkedin: string;
}

export const profile: Profile = {
  name: "Alex Morgan",
  title: "Full-Stack Developer",
  tagline:
    "Building fast, accessible web applications with TypeScript, React, and Node.js.",
  email: "alex.morgan@example.com",
  github: "https://github.com/alexmorgan-dev",
  linkedin: "https://linkedin.com/in/alexmorgan-dev",
};
