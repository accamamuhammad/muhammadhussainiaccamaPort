import { prisma } from "./lib/prisma";
import { getJoke } from "./lib/api.js";

import NavBar from "./components/NavBar";
import AboutMe from "./components/AboutMe";
import Projects from "./components/Projects";
import WorkExperience from "./components/WorkExperience";
import Education from "./components/Education";
import Posts from "./components/Posts";
import TechStack from "./components/TechStack";
import JokePreloader from "./components/JokePreloader"; // Import the preloader

export default async function Home() {
  const [profile, jokeData] = await Promise.all([
    prisma.profile.findFirst({
      include: {
        links: true,
        projects: true,
        experience: true,
        education: true,
        posts: true,
        techStack: true,
      },
    }),
    getJoke(),
  ]);

  if (!profile) {
    return <div>No profile data found.</div>;
  }

  const joke = jokeData[0]; // Assuming it returns an array
  const { name, intro, links, projects, experience, education, posts, techStack } = profile;

  return (
    <>
      <JokePreloader joke={joke} />
      
      <main className="w-screen h-fit bg-primaryBg flex items-center justify-center">
        <div className="font-mono w-screen h-fit sm:w-[760px] gap-12 sm:gap-16 flex items-center justify-start flex-col">
          <NavBar name={name} intro={intro} links={links} />
          <AboutMe data={profile} />
          <Projects data={projects} />
          <WorkExperience data={experience} />
          <Education data={education} />
          <Posts data={posts} />
          <TechStack data={techStack} />
          
          {/* Optional: Keep the joke at the bottom too, or remove it */}
          <div className="border border-slate-800 p-6 rounded-lg opacity-50">
            <h3 className="text-xs uppercase tracking-tighter mb-2">Final Byte</h3>
            <p className="text-sm">{joke.setup}</p>
            <p className="text-sm text-emerald-500">{joke.punchline}</p>
          </div>
        </div>
      </main>
    </>
  );
}