function Footer() {
  return (
    <footer className="bg-[#021818] text-white px-24 py-20">
      {/* Top Section */}
      <div className="flex justify-between">
        {/* Left */}
        <div className="space-y-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-medium">Clause</h1>
          </div>

          {/* Contact */}
          <div className="space-y-5 text-gray-300">
            <div>
              <span>hello@clause.com</span>
            </div>

            <div>
              <span>+621 987 654 321</span>
            </div>
          </div>
        </div>

        {/* Columns */}
        <div className="flex gap-40">
          {/* Solution */}
          <div className="space-y-6">
            <h2 className="text-lg">Solution</h2>

            <ul className="space-y-4 text-gray-300">
              <li>Why Cequence</li>
              <li>Features</li>
              <li>OpenAI</li>
              <li>Technology</li>
              <li>Security</li>
            </ul>
          </div>

          {/* Customers */}
          <div className="space-y-6">
            <h2 className="text-lg">Customers</h2>

            <ul className="space-y-4 text-gray-300">
              <li>Procurement</li>
              <li>Sales</li>
              <li>Legal</li>
              <li>Medium</li>
              <li>Enterprise</li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-6">
            <h2 className="text-lg">Resources</h2>

            <ul className="space-y-4 text-gray-300">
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

      {/* Bottom */}
      <div className="mt-24 flex justify-between items-center">
        <p className="text-gray-400">
          © Copyright 2024 Clause. All rights reserved.
        </p>

        <div className="flex gap-8 text-gray-300">
          <span className="cursor-pointer hover:text-white">Twitter</span>
          <span className="cursor-pointer hover:text-white">LinkedIn</span>
          <span className="cursor-pointer hover:text-white">Instagram</span>
          <span className="cursor-pointer hover:text-white">YouTube</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;