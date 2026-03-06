import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import 'dotenv/config';

// After New Changes
// npx prisma db seed

// 1. Setup the connection pool
const connectionString = `${process.env.DATABASE_URL}`;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

// 2. Pass the adapter into the client
const prisma = new PrismaClient({ adapter });

async function main() {
  const profileId = "portfolio-owner-muhammad";

  // 1. Clean up existing data
  await prisma.socialLink.deleteMany({});
  await prisma.project.deleteMany({});
  await prisma.workExperience.deleteMany({});
  await prisma.education.deleteMany({});
  await prisma.blogPost.deleteMany({});
  await prisma.techItem.deleteMany({});
  await prisma.profile.deleteMany({});

  // 2. Upsert the Profile and all related data
  const profile = await prisma.profile.create({
    data: {
      id: profileId,
      intro: "Hi 👋, my name is ",
      name: "Accama Muhammad ",
      aboutMe:
        "Hey there 👋, I’m Muhammad, part code wrangler, part idea launcher. I bring ideas to life on the web, building sites that feel alive, tell stories, and actually get things done. When I’m not buried in React components or chasing down a stubborn bug, I’m exploring the worlds of blockchain and AI always tinkering, experimenting, and seeing what’s possible. I’m here to build cool stuff, learn endlessly, and push my creativity further. 🚀",

      links: {
        create: [
          { platform: "Github", url: "https://github.com/accamamuhammad" },
          { platform: "Blog", url: "https://accamamuhammad.hashnode.dev/" },
          { platform: "Dribble", url: "https://dribbble.com/accamamuhammad17" },
        ],
      },
      projects: {
        create: [
          {
            title: "LoadStack",
            link: "https://vision-template-website.vercel.app/",
            description:
              "AI powered site that gives you the right VS Code extensions...",
            state: "complete",
          },
          {
            title: "Envision Consulting",
            link: "https://vision-template-website.vercel.app/",
            description:
              "A polished, strategic website for coaches & consultants...",
            state: "complete",
          },
          {
            title: "Business Consultant",
            link: "https://upreach-template-website.vercel.app/",
            description:
              "A professionally built website designed for business coaches...",
            state: "complete",
          },
        ],
      },
      experience: {
        create: [
          {
            workPlace: "Nile MSSN",
            date: "December 2025 - Present",
            position: "Web Developer",
          },
          {
            workPlace: "Protus Web",
            date: "August 2025 - Present",
            position: "Founder & CTO",
          },
        ],
      },
      education: {
        create: [
          {
            place: "Bro Code",
            date: "May 2025",
            title: "React Fundamentals: Mastering Hooks and Dynamic Rendering",
          },
          {
            place: "FreeCodeCamp",
            date: "September 2024",
            title:
              "Front-End Web Development: HTML, CSS, JavaScript & TailwindCSS",
          },
        ],
      },
      posts: {
        create: [
          {
            date: "04 09 2025",
            title: "7 Tailwind CSS Features You're Not Using But Should",
            link: "https://accamamuhammad.hashnode.dev/7-tailwind-css-features-youre-not-using-but-should",
          },
          {
            date: "30 07 2024",
            title: "7 Reasons Why TailwindCSS Outshines Traditional CSS",
            link: "https://accamamuhammad.hashnode.dev/7-reasons-why-tailwindcss-outshines-traditional-css",
          },
        ],
      },
      techStack: {
        create: [
          { name: "HTML", state: "complete" },
          { name: "CSS", state: "complete" },
          { name: "React", state: "complete" },
          { name: "NextJS", state: "complete" },
          { name: "Tailwind", state: "complete" },
          { name: "JavaScript", state: "complete" },
          { name: "Typescript", state: "complete" },
          { name: "Prisma", state: "complete" },
          { name: "Neon", state: "complete" },
          { name: "Git, Github", state: "complete" },
          { name: "NodeJS", state: "complete" },
          { name: "Vercel", state: "complete" },
        ],
      },
    },
  });

  console.log("Database seeded successfully! 🌱");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });