import React from "react";
import {
  FaLinkedin,
  FaSquareFacebook,
  FaSquareGithub,
  FaSquareInstagram,
} from "react-icons/fa6";

function Footer() {
  return (
    <>
      <hr />
      <footer className="py-12">
        <div className="max-w-screen-2xl bg-gray-200 shadow-gray-400 container mx-auto px-4 md:px-20 my-20 shadow-2xl mt-10 mb-0">
          <div className="flex flex-col items-center justify-center">
            <div className="flex space-x-4 mt-4">
                <a href="https://www.facebook.com/">
              <FaSquareFacebook
                size={24}
                className="text-2xl cursor-pointer hover:scale-110 hover:bg-pink-700 rounded duration-300"
              />
              </a>
              <a href="https://github.com/AnshulKumar72/">
              <FaSquareGithub
                size={24}
                className="text-2xl cursor-pointer hover:scale-110 hover:bg-pink-700 rounded duration-300"
              />
              </a>
              <a href="https://www.instagram.com/">
              <FaSquareInstagram
                size={24}
                className="text-2xl cursor-pointer hover:scale-110 hover:bg-pink-700 rounded duration-300"
              />
              </a>
              <a href="https://www.linkedin.com/in/anshulkumar72/">
              <FaLinkedin
                size={24}
                className="text-2xl cursor-pointer hover:scale-110 hover:bg-pink-700 rounded duration-300"
              />
              </a>
            </div>
            <div className="mt-8 border-t border-black pt-8 flex flex-col items-center mb-4">
                <p className="text-sm">&copy, 2025 @adarsh. All rights reserved.</p>
                <p className="text-sm">Keep learning, ❤️ keep growing</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
