import {
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

function Footer() {
  return (
    <>
      <div className="bg-[#243938] px-24 py-16 flex justify-between items-center">
        <h1 className="text-white text-6xl font-medium leading-tight">
          Discover the full scale of
          <br />
          <span className="underline decoration-lime-300">Clause</span>{" "}
          capabilities
        </h1>

        <div className="flex gap-6">
          <button className="bg-white px-8 py-4 rounded-2xl font-medium shadow-lg">
            Get a Demo
          </button>

          <button className="bg-lime-300 px-8 py-4 rounded-2xl font-medium shadow-lg">
            Start for Free
          </button>
        </div>
      </div>

      <footer className="bg-[#021212] text-white px-24 py-20">
        <div className="flex justify-between">
          <div>
            <h1 className="text-4xl font-medium mb-10">Clause</h1>

            <div className="space-y-6 text-gray-300">
              <p>✉ hello@clause.com</p>
              <p>☎ +621 987 654 321</p>
            </div>
          </div>

          <div className="flex gap-40">
            <div>
              <h2 className="mb-8 text-lg">Solution</h2>

              <ul className="space-y-5 text-gray-300">
                <li>Why Cequence</li>
                <li>Features</li>
                <li>OpenAI</li>
                <li>Technology</li>
                <li>Security</li>
              </ul>
            </div>

            <div>
              <h2 className="mb-8 text-lg">Customers</h2>

              <ul className="space-y-5 text-gray-300">
                <li>Procurement</li>
                <li>Sales</li>
                <li>Legal</li>
                <li>Medium</li>
                <li>Enterprise</li>
              </ul>
            </div>

            <div>
              <h2 className="mb-8 text-lg">Resources</h2>

              <ul className="space-y-5 text-gray-300">
                <li>Pricing</li>
                <li>Contact Sales</li>
                <li>
                  Changelog <span className="text-lime-300">•</span>
                </li>
                <li>Blog</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-24 flex justify-between items-center text-gray-400">
          <p>© Copyright 2024 Clause. All rights reserved.</p>

          <div className="flex gap-8 text-xl">
            <FaTwitter className="cursor-pointer hover:text-white" />
            <FaLinkedinIn className="cursor-pointer hover:text-white" />
            <FaInstagram className="cursor-pointer hover:text-white" />
            <FaYoutube className="cursor-pointer hover:text-white" />
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;