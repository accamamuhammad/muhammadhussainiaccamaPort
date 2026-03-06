import { prisma } from "./lib/prisma";
import { getJoke } from "./lib/api.js";

import NavBar from "./components/NavBar";
import AboutMe from "./components/AboutMe";
import Projects from "./components/Projects";
import WorkExperience from "./components/WorkExperience";
import Education from "./components/Education";
import Posts from "./components/Posts";
import TechStack from "./components/TechStack";

export default async function Home() {
  const profile = await prisma.profile.findFirst({
    include: {
      links: true,
      projects: true,
      experience: true,
      education: true,
      posts: true,
      techStack: true,
    },
  });

  if (!profile) {
    return <div>No profile data found.</div>;
  }

  const {
    name,
    intro,
    aboutMe,
    links,
    projects,
    experience,
    education,
    posts,
    techStack,
  } = profile;

  const joke = await getJoke();

  // console.log(joke[0].setup);
  // console.log(joke[0].punchline);

  return (
    <main className="w-screen h-fit bg-primaryBg flex items-center justify-center">
      <div className="font-mono w-screen h-fit sm:w-[760px] gap-12 sm:gap-16 flex items-center justify-start flex-col">
        <NavBar name={name} intro={intro} links={links} />
        <AboutMe data={aboutMe} />
        <Projects data={projects} />
        <WorkExperience data={experience} />
        <Education data={education} />
        <Posts data={posts} />
        <TechStack data={techStack} />
      </div>
    </main>
  );
}
