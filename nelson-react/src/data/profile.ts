export const asset = (name: string) => `${import.meta.env.BASE_URL}${name}`;
export const github = "https://github.com/Nellyblaze";
// export const github2 = "https://friendly-gelato-7ef7f8.netlify.app/"
export const skills = [
  ["⚛", "React"],
  ["N", "Next.js"],
  ["TS", "TypeScript"],
  ["JS", "JavaScript"],
  ["≈", "Tailwind CSS"],
  ["V", "Vue.js"],
  ["A", "Angular"],
  ["B", "Bootstrap"],
  ["H5", "HTML"],
  ["C3", "CSS"],
  ["✳", "AI-assisted design"],
  ["AI", "AI-assisted development"],
] as const;
export interface Project {
  title: string;
  description: string;
  tags: string[];
  url: string;
  label: string;
  image?: string;
}
export const projects: Project[] = [
  {
    title: "Portfolio — first edition",
    description:
      "An early independent project exploring responsive web design and the fundamentals of HTML, CSS and JavaScript. Preserved as a record of my development journey.",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://nellyblaze.github.io/portfolio/",
    label: "Original portfolio",
    image: "portfolio-website.png"
  },
  {
    title: "Who Wants To Be A Millionaire ",
    description:
      "The website recreates the core experience and key processes of *Who Wants to Be a Millionaire?*. and incooperates HTML, CSS AND JS.",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://friendly-gelato-7ef7f8.netlify.app/",
    label: "WWTBAM website",
    image: "WWTBAM.png"
  },
  {
    title: "Finixio Website ",
    description:
      "The website serves as a milestone project, demonstrating my understanding of the core concepts of HTML, CSS, and JavaScript. It reflects my ability to build a clean, functional web page and highlights my readiness to advance to the next stage of web development. It incooperates HTML, CSS AND JS",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://nellyblaze.github.io/FINIXIO/",
    label: "Finixio website",
    image: "finixio.png"
  }
];

export function downloadCV(
  fileName: string = "CHUKWUEMEKA NELSON RESUME.pdf",
  downloadAs: string = fileName,
): void {
  if (!fileName) {
    console.error("downloadCV: fileName is required");
    return;
  }

  const link = document.createElement("a");
  link.href = asset(fileName);          // resolves BASE_URL + fileName
  link.download = downloadAs;           // forces save + sets filename
  document.body.appendChild(link);
  link.click();
  link.remove();                         // cleaner than removeChild
}

