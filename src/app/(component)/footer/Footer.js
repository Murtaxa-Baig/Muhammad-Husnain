import { FaGithub, FaFacebook } from "react-icons/fa";
import { TiSocialLinkedin } from "react-icons/ti";
// import footer from "@/app/public/imag/footer.png";

const Footer = () => {
  let date = new Date();
  let year = date.getFullYear();
  return (
    <div
      className="relative bg-gray-100 text-center  mt-24 py-28"
      // style={{
      //   backgroundImage: `url(${footer.src})`,
      //   backgroundRepeat: "no-repeat",
      //   backgroundSize: "cover",
      // }}
    >
      {/* Social Media Icons */}
      <div className="flex justify-center gap-4 mb-4">
        <a
          href="https://www.linkedin.com/in/muhammad-husnain-7606a0234"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#383838] p-3 rounded-lg hover:bg-[#b7ff32da] transition"
        >
          <TiSocialLinkedin className="text-white text-2xl " />
        </a>
        <a
          href="https://github.com/husnain917"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#383838] p-3 rounded-lg hover:bg-[#b7ff32da] transition"
        >
          <FaGithub className="text-white text-2xl" />
        </a>
        <a
          href="https://www.facebook.com/honey.ansari.5621"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#383838] p-3 rounded-lg hover:bg-[#b7ff32da] transition"
        >
          <FaFacebook className="text-white text-2xl" />
        </a>
      </div>

      {/* Footer Text */}
      <p className="text-gray-600 text-md">
        ©{year} Muhammad Husnain - Portfolio. All rights reserved.{" "}
      </p>
    </div>
  );
};

export default Footer;
