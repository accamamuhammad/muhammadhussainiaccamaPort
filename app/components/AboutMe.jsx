"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Github
import DarkGithub from "../../public/assets/icons/GithubDark.svg";
import LightGithub from "../../public/assets/icons/GithubLight.svg";
// Email
import DarkEmail from "../../public/assets/icons/EnveloperDark.svg";
import LightEmail from "../../public/assets/icons/EnveloperLight.svg";
// Dribble
import DribbleIcon from "../../public/assets/icons/dribbble-logo.png";
// Blog
import BlogIcon from "../../public/assets/icons/pencil.png";
export default function AboutMe({ data, currentTheme }) {
  const links = data?.links || {}; 

  return (
    <div id="aboutMe" className="pl-7 pr-11">
      <h1 className="text-2xl text-primaryText font-semibold">Hey there!</h1>
      <p className="mt-4 text-xs text-justify sm:text-sm leading-[1.35rem] sm:leading-[1.6rem] text-primaryText">
        {data?.intro || ""}
        <span className="text-secondaryText">{data?.name || ""}</span>
        {data?.aboutMe || ""}
      </p>

      <div className="mt-3 gap-4 flex flex-row items-center justify-start">
        <p className="text-secondaryText font-medium text-xs sm:text-sm leading-[1.55rem]">
          Find me on
        </p>
        <div className="gap-5 flex flex-row items-center justify-center">
          <Link href="mailto:protusweb@gmail.com">
            <Image
              width={14}
              height={14}
              alt="Email Icon"
              src={currentTheme ? DarkEmail : LightEmail}
            />
          </Link>

          {links.Github && (
            <Link href={links.Github} target="_blank">
              <Image
                width={14}
                height={14}
                alt="Github Icon"
                src={currentTheme ? DarkGithub : LightGithub}
              />
            </Link>
          )}

          {links.Dribble && (
            <Link href={links.Dribble} target="_blank">
              <Image width={14} height={14} alt="Dribble Icon" src={DribbleIcon} />
            </Link>
          )}

          {links.Blog && (
            <Link href={links.Blog} target="_blank">
              <Image width={14} height={14} alt="Blog Icon" src={BlogIcon} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}