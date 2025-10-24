"use client";
import { useState } from "react";
import Image from "next/image";
import image1 from "@/app/public/imag/image1.png";
import image1Logo from "@/app/public/imag/image1Logo.png";
import image2 from "@/app/public/imag/image2.png";
import image2Logo from "@/app/public/imag/image2Logo.png";
import image3 from "@/app/public/imag/image3.png";
import image3Logo from "@/app/public/imag/image3Logo.png";
import { RiArrowDownBoxLine, RiArrowUpBoxLine } from "react-icons/ri";
import { useRouter } from "next/navigation";
const Projects = () => {
  const router = useRouter()
  const [showMore, setShowMore] = useState({
    project1: false,
    project2: false,
    project3: false,
  });

  const toggleShowMore = (project) => {
    setShowMore((prev) => ({ ...prev, [project]: !prev[project] }));
  };

  return (
    <>
      {/* Project 1 */}
      <div className="flex flex-col md:flex-row items-center md:items-start p-6 md:p-12 mx-4 lg:mx-16 rounded-xl">
        {/* Left Section - Text */}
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
            </ol>
          </div>
          <div className="mt-4 md:mt-6 w-full justify-center lg:justify-start">
            <button
              onClick={() => router.push("/Portfolio")}
              className="px-4 py-2 bg-black text-white rounded-lg shadow-md hover:bg-gray-800"
            >
              View Case{" "}
              <RiArrowDownBoxLine className="inline-block ml-2 w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Right Section - Image */}
        <div className="flex-1 flex flex-col items-center md:items-start mt-8 md:mt-0 md:ml-8">
          <div className="relative flex items-center justify-center">
            <Image
              src={image1}
              alt="Mobile Mockup"
              width={450}
              height={400}
              className="rounded-lg "
            />
          </div>
        </div>
      </div>

      {/* Project 2 */}
      <div className="flex flex-col md:flex-row items-center md:items-start p-6 md:p-12 mx-4 lg:mx-7 rounded-xl">
        {/* Left Section */}
        <div className="flex-1 mt-8 md:mt-0 -ml-0 lg:-ml-8">
          <div className="relative flex items-center justify-center">
            <Image
              src={image2} // Replace with your image path
              alt="Mobile Mockup"
              width={450}
              height={600}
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
            </ol>
          </div>
          <div className="mt-4 md:mt-6 w-full justify-center lg:justify-start">
            <button
             onClick={() => router.push("/Portfolio")}
              className="px-4 py-2 bg-black text-white rounded-lg shadow-md hover:bg-gray-800"
            >
              View Case <RiArrowDownBoxLine className="inline-block ml-2" />
            </button>
          </div>
        </div>
      </div>
      {/* Project 3 */}
      <div className="flex flex-col md:flex-row items-center md:items-start p-6 md:p-12 mx-4 lg:mx-16 rounded-xl">
        {/* Left Section - Text */}
        <div className="flex-1 text-left space-y-4">
          <div className="flex items-center justify-start mb-5">
            <div className="px-2 py-1 border border-[#d5d8d2] rounded-full bg-[#e7e9e6] text-xs md:text-sm uppercase font-sans">
              ____ Project 3
            </div>
          </div>
          <div>
            <Image src={image3Logo} alt="logo" />
          </div>
          <h3 className="text-xl md:text-3xl lg:text-4xl pr-0 md:pr-6 lg:pr-14 font-bold">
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
            </ol>
          </div>
          <div className="mt-4 md:mt-6 w-full justify-center lg:justify-start">
            <button
              onClick={() => router.push("/Portfolio")}
              className="px-4 py-2 bg-black text-white rounded-lg shadow-md hover:bg-gray-800"
            >
              View Case <RiArrowDownBoxLine className="inline-block ml-2" />
            </button>
          </div>
        </div>

        {/* Right Section - Image */}
        <div className="flex-1 mt-8 md:mt-0 md:ml-8">
          <div className="relative flex items-center justify-center">
            <Image
              src={image3}
              alt="Mobile Mockup"
              width={450}
              height={600}
              className="rounded-lg"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center">

        <button
          onClick={() => router.push("/Portfolio")}
          className="px-8 py-3 mt-2 bg-black text-white rounded-lg shadow-md hover:bg-gray-800"
        >
          View More
        </button>
      </div>
    </>
  );
};

export default Projects;
