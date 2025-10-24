import naveed from "@/app/public/imag/naveed.png";
import bot from "@/app/public/imag/bot.png";
import topLeft from "@/app/public/imag/top-left.png";
import bottomRight from "@/app/public/imag/bottom-right.png";
import Image from "next/image";
import Link from "next/link";

const WorkTogether = () => {
  return (
    <>
      {/* bottom  section//////////////////////////////////////////////////////////////  */}

      <div className="relative -z-20 flex items-center mt-24 justify-center h-80 bg-gray-100 rounded-lg p-8 mx-[10%] md:mx-[15%] shadow-md overflow-hidden">
        {/* Top Left Decoration */}
        <div className="absolute top-[-20px] left-[-20px]">
          <Image
            src={topLeft}
            alt="Top Left Decoration"
            width={120}
            height={120}
            className="rounded-full md:block hidden"
          />
        </div>

        {/* Bottom Right Decoration */}
        <div className="absolute bottom-[-40px] right-[-40px]">
          <Image
            src={bottomRight}
            alt="Bottom Right Decoration"
            width={150}
            height={150}
            className="rounded-full md:block hidden"
          />
        </div>

        {/* Content */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-800">
            Let{"'"}s Work Together
          </h2>
          <p className="text-gray-600 text-xl px-[6%] py-4 mt-4">
            Embrace the power of innovation and collaboration to shape the
            future of technology, learning, and society.
          </p>
          {/* <button className="mt-6 px-6 py-2 bg-[#383838] text-white font-medium rounded shadow hover:bg-[#404040]">
            <Link href="/Contact">
              <p className="cursor-pointer ">Contact Me</p>
            </Link>
          </button> */}
        </div>
      </div>
    </>
  );
};

export default WorkTogether;
