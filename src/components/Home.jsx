// import React from "react";
// import { BsTelegram } from "react-icons/bs";
// import { FaFacebookSquare } from "react-icons/fa";
// import { FaSquareGithub, FaSquareInstagram } from "react-icons/fa6";
// import { IoLogoLinkedin, IoLogoNodejs } from "react-icons/io5";

// import { RiReactjsLine } from "react-icons/ri";
// import { SiExpress, SiMongodb } from "react-icons/si";
// import { ReactTyped } from "react-typed";
// import pic from "../../public/photo.avif";

// function Home() {
//   return (
//     <>
//       <div
//       name="Home"
//       className="max-w-screen-2xl bg-gray-200 shadow-gray-400 container mx-auto px-4 md:px-20 my-20 shadow-2xl hover:scale-95 duration-300">
//         <div className="flex flex-col md:flex-row">
//           <div className="md:w-1/2 mt-12 md:mt-24 space-y-2 order-2 md:order-1 bg-gray-200 opacity-1 mb-5 rounded">
//             <span className="text-xl">Welcome In My Feed</span>
//             <div className="flex space-x-1 text-2xl md:text-4xl">
//               <h1>Hello! I'm a </h1>
//               {/* <span className='text-pink-700 font-bold'>Developer</span> */}
//               <ReactTyped
//                 className="text-pink-700"
//                 strings={["Developer", "Programmer", "Coder"]}
//                 typeSpeed={40}
//                 backSpeed={50}
//                 loop={true}
//               />
//             </div>
//             <br />
//             <p className="text-sm md:text-md text-justify">
//               Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ab odit
//               ad odio quas asperiores modi quia, ratione quis architecto officia
//               at consequatur quod ipsam dolor molestiae porro unde dolorem
//               similique dolorum in eveniet eos?
//             </p>
//             <br />
//             {/*social media*/}
//             <div className="flex flex-col items-center md:flex-row justify-between space-y-6 md:space-y-0">
//               <div className="space-y-2">
//                 <h1 className="font-bold">Available on</h1>
//                 <ul className="flex space-x-5">
//                   <li>
//                     <a href="https://www.facebook.com/">
//                     <FaFacebookSquare className="text-2xl cursor-pointer hover:scale-110 hover:bg-pink-700 rounded duration-300" />
//                     </a>
//                   </li>
//                   <li>
//                     <a href="http://t.me/">
//                     <BsTelegram className="text-2xl cursor-pointer hover:scale-110 hover:bg-pink-700 rounded duration-300" />
//                     </a>
//                   </li>
//                   <li>
//                     <a href="https://www.instagram.com/">
//                     <FaSquareInstagram className="text-2xl cursor-pointer hover:scale-110 hover:bg-pink-700 rounded duration-300" />
//                     </a>
//                   </li>
//                   <li>
//                     <a href="https://www.linkedin.com/in/anshulkumar72/">
//                     <IoLogoLinkedin className="text-2xl cursor-pointer hover:scale-110 hover:bg-pink-700 rounded duration-300" />
//                   </a>
//                   </li>
//                   <li>
//                     <a href="https://github.com/AnshulKumar72/">
//                     <FaSquareGithub className="text-2xl cursor-pointer hover:scale-110 hover:bg-pink-700 rounded duration-300" />
//                   </a>
//                   </li>
//                 </ul>
//               </div>
//               <div className="space-y-2">
//                 <h1 className="font-bold">Currently working on</h1>
//                 <div className="flex space-x-5">
//                   <SiMongodb className="text-xl md:text-3xl hover:scale-110 hover:bg-pink-700 rounded-full border-[2px]" />
//                   <SiExpress className="text-xl md:text-3xl hover:scale-110 hover:bg-pink-700 rounded-full border-[2px]" />
//                   <RiReactjsLine className="text-xl md:text-3xl hover:scale-110 hover:bg-pink-700 rounded-full border-[2px]" />
//                   <IoLogoNodejs className="text-xl md:text-3xl hover:scale-110 hover:bg-pink-700 rounded-full border-[2px]" />
//                 </div>
//               </div>
//             </div>
//             <div className="space-y-2">
//             <span class="text-xs md:text-3xl hover:scale-110 hover:bg-pink-700 rounded-full border-[1px]">Download Resume</span>
//             </div>
//           </div>
//           <div className="md:w-1/2 md:ml-48 md:mt-20 mt-8 order-1">
//           <img 
//           src={pic}
//           className="rounded-full md:w-[450px] md:h-[450px]"
//           alt="" />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Home;


// ==================================

import React from "react";
import { BsTelegram } from "react-icons/bs";
import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareGithub, FaSquareInstagram } from "react-icons/fa6";
import { IoLogoLinkedin, IoLogoNodejs } from "react-icons/io5";

import { RiReactjsLine } from "react-icons/ri";
import { SiExpress, SiMongodb } from "react-icons/si";
import { ReactTyped } from "react-typed";
import pic from "../../public/photo.avif";

function Home() {
  // Function to handle resume download
  const handleDownload = () => {
    const fileUrl = "/resume/resume.pdf"; // Replace with the correct file path
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = "resume.pdf"; // Name of the downloaded file
    link.click();
  };

  return (
    <>
      <div
        name="Home"
        className="max-w-screen-2xl bg-gray-200 shadow-gray-400 container mx-auto px-4 md:px-20 my-20 shadow-2xl hover:scale-95 duration-300"
      >
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 mt-12 md:mt-24 space-y-2 order-2 md:order-1 bg-gray-200 opacity-1 mb-5 rounded">
            <span className="text-xl">Welcome In My Feed</span>
            <div className="flex space-x-1 text-2xl md:text-4xl">
              <h1>Hello! I'm a </h1>
              <ReactTyped
                className="text-pink-700"
                strings={["Developer", "Programmer", "Coder"]}
                typeSpeed={40}
                backSpeed={50}
                loop={true}
              />
            </div>
            <br />
            <p className="text-sm font-serif md:text-md text-justify">
            I’m Adarsh Kumar—a passionate Developer, Programmer, and Problem-Solver, on a mission to turn ideas into reality through code. With a knack for creativity and a solid foundation in technology, I specialize in building solutions that are as functional as they are innovative. Whether it's crafting robust web applications or exploring the vast depths of programming, I'm driven by the thrill of continuous learning and improvement.
            </p>
            <br />
            {/*social media*/}
            <div className="flex flex-col items-center md:flex-row justify-between space-y-6 md:space-y-0">
              <div className="space-y-2">
                <h1 className="font-bold">Available on</h1>
                <ul className="flex space-x-5">
                  <li>
                    <a href="https://www.facebook.com/">
                      <FaFacebookSquare className="text-2xl cursor-pointer hover:scale-110 hover:bg-pink-700 rounded duration-300" />
                    </a>
                  </li>
                  <li>
                    <a href="http://t.me/">
                      <BsTelegram className="text-2xl cursor-pointer hover:scale-110 hover:bg-pink-700 rounded duration-300" />
                    </a>
                  </li>
                  <li>
                    <a href="https://www.instagram.com/">
                      <FaSquareInstagram className="text-2xl cursor-pointer hover:scale-110 hover:bg-pink-700 rounded duration-300" />
                    </a>
                  </li>
                  <li>
                    <a href="https://www.linkedin.com/in/anshulkumar72/">
                      <IoLogoLinkedin className="text-2xl cursor-pointer hover:scale-110 hover:bg-pink-700 rounded duration-300" />
                    </a>
                  </li>
                  <li>
                    <a href="https://github.com/AnshulKumar72/">
                      <FaSquareGithub className="text-2xl cursor-pointer hover:scale-110 hover:bg-pink-700 rounded duration-300" />
                    </a>
                  </li>
                </ul>
              </div>
              <div className="space-y-2">
                <h1 className="font-bold">Currently working on</h1>
                <div className="flex space-x-5">
                  <SiMongodb className="text-xl md:text-3xl hover:scale-110 hover:bg-pink-700 rounded-full border-[2px]" />
                  <SiExpress className="text-xl md:text-3xl hover:scale-110 hover:bg-pink-700 rounded-full border-[2px]" />
                  <RiReactjsLine className="text-xl md:text-3xl hover:scale-110 hover:bg-pink-700 rounded-full border-[2px]" />
                  <IoLogoNodejs className="text-xl md:text-3xl hover:scale-110 hover:bg-pink-700 rounded-full border-[2px]" />
                </div>
              </div>
            </div>
            <div className=" flex flex-col items-center md:flex-row justify-between space-y-6 md:space-y-0">
              {/* Download Resume Button */}
              <button
                onClick={handleDownload}
                className="text-xs md:text-3xl hover:scale-100 hover:text-black hover:bg-pink-700 rounded-full border-[1px] px-4 py-2 bg-pink-500 text-white"
              >
                Download Resume
              </button>
            </div>
          </div>
          <div className="md:w-1/2 md:ml-48 md:mt-20 mt-8 order-1">
            <img
              src={pic}
              className="rounded-full md:w-[450px] md:h-[450px]"
              alt=""
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;