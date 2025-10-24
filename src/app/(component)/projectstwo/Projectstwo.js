"use client";
// components/ProjectCard.js
import Image from "next/image";
import image1 from "@/app/public/imag/image1.png";
import image1Logo from "@/app/public/imag/image1Logo.png";
import image2 from "@/app/public/imag/image2.png";
import image2Logo from "@/app/public/imag/image2Logo.png";
import image3 from "@/app/public/imag/image3.png";
import image3Logo from "@/app/public/imag/image3Logo.png";
import image4 from "@/app/public/imag/image4.png";
import image4Logo from "@/app/public/imag/image4logo.png";
import image5 from "@/app/public/imag/image5.png";
import image5Logo from "@/app/public/imag/image5logo.png";
import image6 from "@/app/public/imag/image6.png";
import image6Logo from "@/app/public/imag/image6logo.png";
import image7 from "@/app/public/imag/image7.png";
import image7Logo from "@/app/public/imag/image7logo.png";
import { useState } from "react";
import Footer from "../footer/Footer";
import { RiArrowDownBoxLine, RiArrowUpBoxLine } from "react-icons/ri";
const Projectstwo = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };
  const [showMore, setShowMore] = useState({
    project1: false,
    project2: false,
    project3: false,
    project4: false,
    project5: false,
    project6: false,
    project7: false,
    project8: false,
  });

  const toggleShowMore = (projectKey) => {
    setShowMore((prevState) => ({
      ...prevState,
      [projectKey]: !prevState[projectKey], // Toggle specific project
    }));
  };
  return (
    <>
      {/* start project 1//////////////////////////////////////////////////////// */}
      <div className="flex flex-col md:flex-row items-center md:items-start p-6 md:p-12 mx-4 lg:mx-16 rounded-xl">
        {/* Left Section */}
        <div className="flex-1 text-left space-y-4">
          <div className="flex items-center justify-start mb-5">
            <div className="px-2 py-1 border border-[#d5d8d2] rounded-full bg-[#e7e9e6] text-xs md:text-sm uppercase font-sans">
              ____ Project 1
            </div>
          </div>
          <div>
            <Image src={image1Logo} alt="logo" />
          </div>
          <h3 className="text-xl md:text-2xl lg:text-3xl pr-0 lg:pr-8 font-bold">
            Building a 5-star Fitness training app
          </h3>

          <p className="text-gray-600 pr-0 md:pr-12 lg:pr-24 text-sm md:text-base">
            Torque is a Progressive Web App (PWA) designed to deliver personalized fitness and wellness experiences. Users receive tailored workout plans, nutritional guidance, and progress tracking—all within an accessible, responsive web platform. Built for flexibility and ease of use, Torque empowers individuals to stay on top of their health goals anytime, anywhere.
          </p>

          <div>
            <ol className="list-decimal pl-6 text-gray-600 text-sm md:text-base">
              <li>
                <span className="font-semibold">
                  Built the frontend using
                </span>{" "}
                Next.js to deliver a fast, responsive, and SEO-friendly PWA experience across devices.
              </li>
              <li>
                <span className="font-semibold">
                  Developed backend services
                </span>{" "}
                with Node.js and Express to handle workouts, meal plans, and user progress data.              </li>
              <li>
                <span className="font-semibold">
                  Integrated dynamic dashboards
                </span>{" "}
                that display weekly fitness plans, meal suggestions, and personal progress tracking.
              </li>
              <li>
                <span className="font-semibold">
                  Implemented secure user authentication
                </span>{" "}
                and personalized user profiles for saving preferences and tracking routines.
              </li>

              <li>
                <span className="font-semibold">
                  Focused on a clean, mobile-friendly UI,
                </span>{" "}
                making it easy for users to navigate, follow plans, and stay motivated.
              </li>
            </ol>
            {/* )} */}
          </div>
          {/* <div className="mt-4 md:mt-6 w-full justify-center lg:justify-start">
            <button
              onClick={() => toggleShowMore("project1")}
              className="px-4 py-2 bg-black text-white rounded-lg shadow-md hover:bg-gray-800"
            >
              {showMore.project1 ? (
                <>
                  Show Less <RiArrowUpBoxLine className="inline-block ml-2" />
                </>
              ) : (
                <>
                  View Case <RiArrowDownBoxLine className="inline-block ml-2" />
                </>
              )}
            </button>
          </div> */}
        </div>

        {/* Right Section */}
        <div className="flex-1 flex flex-col items-center md:items-start mt-8 md:mt-0 md:ml-8">
          <div className="relative flex items-center justify-center">
            <Image
              src={image1} // Replace with your image path
              alt="Mobile Mockup"
              width={450}
              height={400}
              // className="rounded-lg w-full md:w-auto"
              className="rounded-lg"
            />
          </div>
          {/* Button Section */}
          {/* <div className="block md:hidden mt-4 justify-center">
            <div className="mt-4 md:mt-6 w-full justify-center lg:justify-start">
              <button
                onClick={() => toggleShowMore("project2")}
                className="px-4 py-2 bg-black text-white rounded-lg shadow-md hover:bg-gray-800"
              >
                {showMore.project1 ? (
                  <>
                    Show Less <RiArrowUpBoxLine className="inline-block ml-2" />
                  </>
                ) : (
                  <>
                    View Case{" "}
                    <RiArrowDownBoxLine className="inline-block ml-2" />
                  </>
                )}
              </button>
            </div>
          </div> */}
        </div>
      </div>

      {/* start project 2//////////////////////////////////////////////////////// */}
      <div className="flex flex-col md:flex-row items-center md:items-start p-6 md:p-12 mx-4 lg:mx-7 rounded-xl">
        {/* Left Section */}
        <div className="flex-1 mt-8 md:mt-0 -ml-0 lg:-ml-8">
          <div className="relative flex items-center justify-center">
            <Image
              src={image2} // Replace with your image path
              alt="Mobile Mockup"
              width={450}
              height={600}
              // className="rounded-lg w-full md:w-auto"
              className="rounded-lg"
            />
          </div>
        </div>
        {/* Right Section */}
        <div className="flex-1 w-full md:w-1/2 text-left space-y-4 mt-8 md:mt-0">
          <div className="flex items-center justify-start mb-5">
            <div className="px-2 py-1 border border-[#d5d8d2] rounded-full bg-[#e7e9e6] text-xs md:text-sm uppercase font-sans">
              ____ Project 2
            </div>
          </div>
          <div>
            <Image src={image2Logo} alt="logo" />
          </div>
          <h3 className="text-xl md:text-2xl lg:text-3xl pr-0 lg:pr-8 font-bold">
            {"Nesti – AI-Powered Realtor & Tenant Matching Platform"}
          </h3>

          <p className="text-gray-600 pr-0 md:pr-12 lg:pr-24 text-sm md:text-base">
            Nesti is an AI-driven web platform designed to connect realtors and tenants by matching rental properties with potential tenants based on their preferences, location, and lifestyle. The platform streamlines the property search process while offering realtors efficient tools to manage listings, inquiries, and applications all through an intuitive, scalable system.
          </p>

          <div className="mr-[5%]">
            {/* First List Item */}
            <ol className="list-decimal pl-6 text-gray-600 text-sm md:text-base">
              <li>
                <span className="font-semibold">
                  Built the frontend
                </span>{" "}
                using ReactJS to deliver a clean, user-friendly interface for both tenants and realtors, with seamless navigation and property filtering.
              </li>

              <li>
                <span className="font-semibold">
                  Developed the backend
                </span>{" "}
                with Node.js to support secure user authentication, listing management, and communication between parties.
              </li>
              <li>
                <span className="font-semibold">
                  Enhanced AI matching capabilities
                </span>{" "}
                to align property recommendations with tenant preferences using real-time behavioral data and scoring mechanisms.
              </li>

              <li>
                <span className="font-semibold">
                  Integrated guided onboarding flows
                </span>{" "}
                for both realtors and tenants, improving user engagement and platform retention.
              </li>

              <li>
                <span className="font-semibold">
                  Implemented cloud-based infrastructure
                </span>{" "}
                and performance optimizations (caching, image handling, etc.) to ensure scalability under high user load.
              </li>
            </ol>
            {/* )} */}
          </div>
          {/* <div className="mt-4 md:mt-6 w-full justify-center lg:justify-start">
            <button
              onClick={() => toggleShowMore("project2")}
              className="px-4 py-2 bg-black text-white rounded-lg shadow-md hover:bg-gray-800"
            >
              {showMore.project2 ? (
                <>
                  Show Less <RiArrowUpBoxLine className="inline-block ml-2" />
                </>
              ) : (
                <>
                  View Case <RiArrowDownBoxLine className="inline-block ml-2" />
                </>
              )}
            </button>
          </div> */}
        </div>
      </div>
      {/* end project 2//////////////////////////////////////////////////////// */}

      {/* start project 3//////////////////////////////////////////////////////// */}

      {/* start project 4//////////////////////////////////////////////////////// */}
      <div className="flex flex-col md:flex-row items-center md:items-start p-6 md:p-12 mx-4 lg:mx-7 rounded-xl">
        {/* Left Section */}

        {/* Right Section */}
        <div className="flex-1 text-left space-y-4 mt-8 md:mt-0">
          <div className="flex items-center justify-start mb-5">
            <div className="px-2 py-1 border border-[#d5d8d2] rounded-full bg-[#e7e9e6] text-xs md:text-sm uppercase font-sans">
              ____ Project 3
            </div>
          </div>
          <div>
            <Image src={image3Logo} alt="logo" />
          </div>
          <h3 className="text-xl md:text-3xl lg:text-4xl pr-0 lg:pr-20 font-bold">
            Award Winning AI Cover Letter and Resume Generator
          </h3>

          <p className="text-gray-600 pr-0 md:pr-12 lg:pr-24 text-sm md:text-base">
            Instaletter is a smart AI-driven platform designed to simplify and personalize the job application process. It empowers users to generate professional, ATS-optimized resumes and tailored cover letters in minutes, based on their career goals and specific job descriptions. The platform enhances job seekers’ chances of landing interviews by providing tools that ensure their applications align with recruiter expectations.
          </p>

          <div className="mr-[5%]">
            <ol className="list-decimal pl-6 text-gray-600 text-sm md:text-base">
              <li>
                <span className="font-semibold">
                  Built the frontend
                </span>{" "}
                using ReactJS to offer users a sleek, guided interface for generating resumes and cover letters effortlessly.
              </li>
              <li className="mt-4">
                <span className="font-semibold">
                  Developed the backend
                </span>{" "}
                with Node.js and Express, integrating AI models to generate personalized documents from user input and job listings.
              </li>
              <li className="mt-4">
                <span className="font-semibold">
                  Utilized OpenAI and Langchain
                </span>{" "}
                {"to create intelligent text generation workflows that adapt to individual job seekers' needs."}
              </li>
              <li className="mt-4">
                <span className="font-semibold">
                  Implemented real-time preview and edit options,
                </span>{" "}
                allowing users to customize AI-generated content with ease.
              </li>
              <li className="mt-4">
                <span className="font-semibold">
                  Designed a secure, user-friendly experience
                </span>{" "}
                with account management features, saved templates, and responsive design for accessibility across devices.
              </li>
              {/* )} */}
            </ol>
          </div>

          {/* <div className="mt-4 w-full flex justify-center md:justify-start">
            <button
              onClick={() => toggleShowMore("project3")}
              className="px-4 py-2 bg-black text-white rounded-lg shadow-md hover:bg-gray-800"
            >
              {showMore.project3 ? (
                <>
                  Show Less <RiArrowUpBoxLine className="inline-block ml-2" />
                </>
              ) : (
                <>
                  View Case <RiArrowDownBoxLine className="inline-block ml-2" />
                </>
              )}
            </button>
          </div> */}
        </div>
        <div className="flex-1 mt-8 md:mt-0 -ml-0 lg:-ml-8">
          <div className="relative flex items-center justify-center">
            <Image
              src={image3} // Replace with your image path
              alt="Mobile Mockup"
              width={450}
              height={600}
              // className="rounded-lg w-full md:w-auto"
              className="rounded-lg"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-start p-6 md:p-12 mx-4 lg:mx-7 rounded-xl">
        {/* Left Section */}
        <div className="flex-1 mt-8 md:mt-0 -ml-0 lg:-ml-8">
          <div className="relative flex items-center justify-center">
            <Image
              src={image4} // Replace with your image path
              alt="Mobile Mockup"
              width={450}
              height={600}
              // className="rounded-lg w-full md:w-auto"
              className="rounded-lg"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex-1 text-left space-y-4 mt-8 md:mt-0">
          <div className="flex items-center justify-start mb-5">
            <div className="px-2 py-1 border border-[#d5d8d2] rounded-full bg-[#e7e9e6] text-xs md:text-sm uppercase font-sans">
              ____ Project 4
            </div>
          </div>
          <div>
            <Image src={image4Logo} alt="logo" />
          </div>
          <h3 className="text-xl md:text-3xl lg:text-4xl pr-0 lg:pr-20 font-bold">
            {"Peabox – Collaboration and File Sharing Platform"}
          </h3>

          <p className="text-gray-600 pr-0 md:pr-12 lg:pr-24 text-sm md:text-base">
            Peabox is a platform designed for seamless collaboration and file sharing, enabling teams to manage and share files securely while facilitating efficient communication. It provides real-time collaboration features for a streamlined workflow.
          </p>

          <div className="mr-[5%]">
            <ol className="list-decimal pl-6 text-gray-600 text-sm md:text-base">

              {/* {showMore.project4 && ( */}
              <>
                <li className="mt-4">
                  Developed the
                  <span className="font-semibold"> frontend</span>{" "}
                  using React to create an intuitive and responsive user interface for easy file management.
                </li>

                <li className="mt-4">
                  ⁠Implemented

                  <span className="font-semibold">
                    {" "}backend
                  </span>{" "}
                  features with Node.js and Express for secure file uploads, sharing, and access control.
                </li>

                <li className="mt-4">
                  ⁠Integrated

                  <span className="font-semibold">
                    {" "}real-time collaboration tools
                  </span>{" "}
                  allowing users to work together on documents and track changes instantly.
                </li>

                <li className="mt-4">
                  Built a
                  <span className="font-semibold">
                    {" "}secure authentication system
                  </span>{" "}
                  with role-based access controls to protect user data and files.
                </li>
                <li className="mt-4">
                  Focused on improving the
                  <span className="font-semibold">
                    {" "}user experience
                  </span>{" "}
                  by ensuring seamless file sharing, real-time updates, and reliable performance.
                </li>



              </>
              {/* )} */}
            </ol>
          </div>

          {/* <div className="mt-4 w-full flex justify-center md:justify-start">
            <button
              onClick={() => toggleShowMore("project4")}
              className="px-4 py-2 bg-black text-white rounded-lg shadow-md hover:bg-gray-800"
            >
              {showMore.project4 ? (
                <>
                  Show Less <RiArrowUpBoxLine className="inline-block ml-2" />
                </>
              ) : (
                <>
                  View Case <RiArrowDownBoxLine className="inline-block ml-2" />
                </>
              )}
            </button>
          </div> */}
        </div>
      </div>

      {/* end project 4//////////////////////////////////////////////////////// */}

      {/* text/////////////////////////////////////////////////////////////////////////////////////// */}

      {/* <div className="p-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Process</h2>
        <p
          className={`text-gray-700 text-justify ${
            showMore.project8 ? "line-clamp-none" : "line-clamp-6"
          }`}
        >
          Holistic App Redesign and Advanced Feature Integration: We approached
          Torque’s problem by focusing on enhancing user experience, increasing
          personalization, and integrating robust tracking features. Our process
          included:
        </p>
        <ol className="list-decimal ml-6">
          <li>
            <strong>User-Centered Design (UCD):</strong>
            <ul className="list-disc ml-6">
              <li>
                Conducted extensive user interviews and surveys to identify pain
                points and desires in the current app experience.
              </li>
              <li>
                Mapped out user journeys to simplify navigation and optimize the
                layout, ensuring users could easily find workout programs and
                nutrition plans tailored to their needs.
              </li>
            </ul>
          </li>

          {showMore.project8 && (
            <>
              <li>
                <strong>Enhanced Personalization Engine:</strong>
                <ul className="list-disc ml-6">
                  <li>
                    Developed an AI-driven personalization feature that creates
                    customized workout routines and meal plans based on user
                    data such as goals, fitness level, and dietary preferences.
                  </li>
                  <li>
                    Implemented interactive onboarding to help users set clear,
                    measurable goals, which the app uses to tailor content
                    dynamically.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Seamless Progress Tracking Integration:</strong>
                <ul className="list-disc ml-6">
                  <li>
                    Integrated the app with popular wearable fitness devices
                    (e.g., Apple Watch, Fitbit), allowing users to automatically
                    track workouts, heart rate, and calories burned.
                  </li>
                  <li>
                    Improved the app{"’"}s in-built progress tracking with
                    real-time updates and visual dashboards for a more intuitive
                    display of milestones and achievements.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Test and Iterate:</strong>
                <ul className="list-disc ml-6">
                  <li>
                    Conducted several rounds of beta testing to gather
                    real-world feedback from users, ensuring that the app
                    redesign met the needs of different user segments.
                  </li>
                  <li>
                    Continuously improved features and fixed bugs based on user
                    feedback to maintain performance and reliability.
                  </li>
                </ul>
              </li>
            </>
          )}
        </ol>
        <button
          onClick={() => toggleShowMore("project8")}
          className="px-4 py-2 bg-black text-white rounded-lg shadow-md hover:bg-gray-800"
        >
          {showMore.project8 ? (
            <>
              Show Less <RiArrowUpBoxLine className="inline-block ml-2" />
            </>
          ) : (
            <>
              View Case <RiArrowDownBoxLine className="inline-block ml-2" />
            </>
          )}
        </button>
      </div> */}

      {/* start project 5//////////////////////////////////////////////////////// */}
      <div className="flex flex-col md:flex-row items-center md:items-start p-6 md:p-12 mx-4 lg:mx-16 rounded-xl">
        {/* Left Section (Text) */}
        <div className="flex-1 text-left space-y-4">
          <div className="flex items-center justify-start mb-5">
            <div className="px-2 py-1 border border-[#d5d8d2] rounded-full bg-[#e7e9e6] text-xs md:text-sm uppercase font-sans">
              ____ Project 5
            </div>
          </div>
          <div>
            <Image src={image5Logo} alt="logo" />
          </div>
          <h3 className="text-xl md:text-3xl lg:text-4xl pr-0 md:pr-6 lg:pr-14 font-bold">
            Go Grocer {"–"} Grocery Delivery App
          </h3>
          <p className="text-gray-600 pr-0 md:pr-6 lg:pr-14 text-sm md:text-base">
            Go Grocer is a real-time delivery app that enables users to order
            groceries and essentials from local stores and have them delivered
            within minutes. The platform supports secure payments and provides a
            seamless shopping experience for a wide range of products.
          </p>
          {/* {showMore.project5 && ( */}
          <ol className="list-decimal pl-6 text-gray-600 text-sm md:text-base">
            <li>
              Developed the <span className="font-semibold">frontend</span>{" "}
              using React Native to create an interactive and user-friendly
              mobile app interface.
            </li>
            <li>
              Built a <span className="font-semibold">scalable backend</span>{" "}
              using Node.js, TypeScript, and Prisma to handle product catalog
              and order management.
            </li>
            <li>
              Implemented{" "}
              <span className="font-semibold">
                secure payment integrations
              </span>
              , including credit card, debit card, and Apple Pay support.
            </li>
            <li>
              Enhanced the{" "}
              <span className="font-semibold">user experience</span> with
              features like tipping couriers, real-time order tracking, and
              rating delivery services.
            </li>
            <li>
              Optimized the backend for{" "}
              <span className="font-semibold">efficient data storage</span>{" "}
              and retrieval with Prisma and a relational database.
            </li>
          </ol>
          {/* // )} */}
          {/* <div className="mt-4 md:mt-6 w-full flex justify-center md:justify-start">
            <button
              onClick={() => toggleShowMore("project5")}
              className="px-4 py-2 bg-black text-white rounded-lg shadow-md hover:bg-gray-800"
            >
              {showMore.project5 ? (
                <>
                  Show Less <RiArrowUpBoxLine className="inline-block ml-2" />
                </>
              ) : (
                <>
                  View Case <RiArrowDownBoxLine className="inline-block ml-2" />
                </>
              )}
            </button>
          </div> */}
        </div>

        {/* Right Section (Image) */}
        <div className="flex-1 mt-8 md:mt-0 md:ml-8">
          <div className="relative flex items-center justify-center">
            <Image
              src={image5} // Replace with your image path
              alt="Mobile Mockup"
              width={450}
              height={600}
              // className="rounded-lg w-full md:w-auto"
              className="rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* start project 6//////////////////////////////////////////////////////// */}
      <div className="flex flex-col md:flex-row items-center md:items-start p-6 md:p-12 mx-4 lg:mx-7 rounded-xl">
        {/* Left Section (Image) */}
        <div className="flex-1 mt-8 md:mt-0 -ml-0 lg:-ml-8">
          <div className="relative flex items-center justify-center">
            <Image
              src={image6} // Replace with your image path
              alt="Mobile Mockup"
              width={450}
              height={600}
              // className="rounded-lg w-full md:w-auto"
              className="rounded-lg"
            />
          </div>
        </div>

        {/* Right Section (Text) */}
        <div className="flex-1 text-left space-y-4 mt-8 md:mt-0">
          <div className="flex items-center justify-start mb-5">
            <div className="px-2 py-1 border border-[#d5d8d2] rounded-full bg-[#e7e9e6] text-xs md:text-sm uppercase font-sans">
              ____ Project 6
            </div>
          </div>
          <div>
            <Image src={image6Logo} alt="logo" />
          </div>
          <h3 className="text-xl md:text-3xl lg:text-4xl pr-0 lg:pr-20 font-bold">
            unoHR {"–"} Employee Management Platform
          </h3>
          <p className="text-gray-600 pr-0 md:pr-12 lg:pr-24 text-sm md:text-base">
            unoHR is a comprehensive platform designed to simplify and optimize
            workplace operations for both employers and employees. It offers
            dynamic dashboards for managing payroll, timesheets, task
            assignments, and employee onboarding, fostering efficiency and
            transparency.
          </p>
          {/* {showMore.project6 && ( */}
          <ol className="list-decimal pl-6 text-gray-600 text-sm md:text-base">
            <li>
              Developed the{" "}
              <span className="font-semibold">employer dashboard</span> for
              managing payroll, tax filings, timesheets, task assignments, and
              employee onboarding.
            </li>
            <li>
              Built the{" "}
              <span className="font-semibold">employee dashboard</span> to
              streamline task management, time logging, and performance
              tracking.
            </li>
            <li>
              Implemented{" "}
              <span className="font-semibold">data integrity</span> and{" "}
              <span className="font-semibold">scalability</span> features to
              ensure smooth operations as the platform grows.
            </li>
            <li>
              Contributed to{" "}
              <span className="font-semibold">frontend and backend</span>{" "}
              development to ensure a responsive and seamless user experience.
            </li>
            <li>
              Focused on creating{" "}
              <span className="font-semibold">user-friendly interfaces</span>{" "}
              and{" "}
              <span className="font-semibold">
                automating operational processes
              </span>{" "}
              to improve workplace productivity.
            </li>
          </ol>
          {/* )} */}
          {/* <div className="mt-4 w-full flex justify-center md:justify-start">
            <button
              onClick={() => toggleShowMore("project6")}
              className="px-4 py-2 bg-black text-white rounded-lg shadow-md hover:bg-gray-800"
            >
              {showMore.project6 ? (
                <>
                  Show Less <RiArrowUpBoxLine className="inline-block ml-2" />
                </>
              ) : (
                <>
                  View Case <RiArrowDownBoxLine className="inline-block ml-2" />
                </>
              )}
            </button>
          </div> */}
        </div>
      </div>

      {/* end project 6//////////////////////////////////////////////////////// */}

      {/* start project 7//////////////////////////////////////////////////////// */}
      <div className="flex flex-col md:flex-row items-center md:items-start p-6 md:p-12 mx-4 lg:mx-7 rounded-xl">
        {/* Left Section (Text) */}
        <div className="flex-1 text-left space-y-4 mt-8 md:mt-0">
          <div className="flex items-center justify-start mb-5">
            <div className="px-2 py-1 border border-[#d5d8d2] rounded-full bg-[#e7e9e6] text-xs md:text-sm uppercase font-sans">
              ____ Project 7
            </div>
          </div>
          <div>
            <Image src={image7Logo} alt="logo" />
          </div>
          <h3 className="text-xl md:text-3xl lg:text-4xl pr-0 lg:pr-20 font-bold">
            Resumas {"–"} Job Application Optimization Platform
          </h3>
          <p className="text-gray-600 pr-0 md:pr-12 lg:pr-24 text-sm md:text-base">
            Resumas is a comprehensive platform that streamlines the job
            application process, helping users optimize resumes, find jobs, and
            enhance their professional profiles. It provides ATS-compliant
            resume tools, job search integration, and LinkedIn profile
            enhancements.
          </p>
          {/* {showMore.project7 && ( */}
          <ol className="list-decimal pl-6 text-gray-600 text-sm md:text-base">
            <li>
              Developed the{" "}
              <span className="font-semibold">Resume Optimizer</span> to align
              resumes with ATS requirements and improve recruiter visibility.
            </li>
            <li>
              Built a user-friendly{" "}
              <span className="font-semibold">Resume Builder</span> with
              customizable templates for effortless resume creation.
            </li>
            <li>
              Integrated the{" "}
              <span className="font-semibold">ZipRecruiter API</span> for
              personalized job searches directly from the platform.
            </li>
            <li>
              Implemented the{" "}
              <span className="font-semibold">
                LinkedIn Profile Optimizer
              </span>{" "}
              to enhance user profiles using resume and job description data.
            </li>
            <li>
              Contributed to creating a seamless and scalable user experience
              with a robust backend and responsive frontend.
            </li>
          </ol>
          {/* )} */}
          {/* <div className="mt-4 w-full flex justify-center md:justify-start">
            <button
              onClick={() => toggleShowMore("project7")}
              className="px-4 py-2 bg-black text-white rounded-lg shadow-md hover:bg-gray-800"
            >
              {showMore.project7 ? (
                <>
                  Show Less <RiArrowUpBoxLine className="inline-block ml-2" />
                </>
              ) : (
                <>
                  View Case <RiArrowDownBoxLine className="inline-block ml-2" />
                </>
              )}
            </button>
          </div> */}
        </div>

        {/* Right Section (Image) */}
        <div className="flex-1 mt-8 md:mt-0 -ml-0 lg:-ml-8">
          <div className="relative flex items-center justify-center">
            <Image
              src={image7} // Replace with your image path
              alt="Resumas Mockup"
              width={450}
              height={600}
              // className="rounded-lg w-full md:w-auto"
              className="rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* end project 7//////////////////////////////////////////////////////// */}

      <Footer />
    </>
  );
};

export default Projectstwo;
