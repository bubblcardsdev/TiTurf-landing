"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {  TbWorld  } from "react-icons/tb";
import Logo from "../public/Images/logo.svg";
import appStore from "../public/Images/appstore.svg";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.xpulsar.titurf";
const LOGIN_URL = "https://app.titurf.in/login";
const APP_STORE_URL ="https://apps.apple.com/in/app/ti-turf/id6796342251";

function isApple() {
  const ua = navigator.userAgent;
  // iPadOS 13+ reports itself as a Mac, so also check for touch support
  return (
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

export default function Navbar() {
  const [storeUrl, setStoreUrl] = useState(PLAY_STORE_URL);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (isApple()) setStoreUrl(APP_STORE_URL);
  }, []);

  return (
    <nav className="absolute top-0 left-0 z-20 w-full">
      <div className=" w-full flex items-center justify-between px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-8 lg:px-16 lg:py-12 ">
        {/* LOGO */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <Image
            src={Logo}
            alt="TI School Turf"
            width={60}
            height={60}
            priority
            className=" w-[38px] sm:w-[44px] md:w-[48px] lg:w-[55px] h-auto "
          />

          <p className=" text-white text-[11px] sm:text-[13px] md:text-[15px] lg:text-lg font-bold leading-[1.1] whitespace-nowrap ">
            TI SCHOOL
            <br />
            TURF
          </p>
        </div>

        {/* RIGHT */}
        <div className=" flex items-center gap-1.5 sm:gap-2 md:gap-2.5 lg:gap-3 ">
          <a
            href="https://tischool.org/"
            aria-label="website"
            className=" w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-white/30 backdrop-blur-sm text-white text-[14px] sm:text-base md:text-xl hover:bg-white/40 transition"
          >
            {/* <FaYoutube /> */}
            <TbWorld />

          </a>

          <a
            href={LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Login"
            className=" h-8 sm:h-9 md:h-10 px-3 sm:px-4 md:px-5 flex items-center justify-center rounded-full bg-white/30 backdrop-blur-sm text-white text-[10px] sm:text-xs md:text-sm font-semibold whitespace-nowrap hover:bg-white/40 transition "
          >
            Login
          </a>

          <a
            href={storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit TI Turf"
            className=" ml-0.5 sm:ml-1 md:ml-2 flex items-center bg-white rounded-full h-8 sm:h-9 md:h-10 px-2 sm:px-3 md:px-4 gap-1 sm:gap-2 md:gap-3 cursor-pointer hover:bg-white/90 transition "
          >
            <span className=" hidden min-[400px]:block text-black text-[10px] sm:text-xs md:text-sm font-semibold whitespace-nowrap ">
              Get the App
            </span>

            <Image
              src={appStore}
              alt="Download app"
              width={40}
              height={26}
              className=" object-contain w-[30px] h-[20px] sm:w-[34px] sm:h-[22px] md:w-[40px] md:h-[26px] "
            />
          </a>
        </div>
      </div>
    </nav>
  );
}
