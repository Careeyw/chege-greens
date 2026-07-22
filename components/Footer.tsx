export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#1B4D3E] text-white mt-20"
    >
      
     <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold">
              Chege Greens
            </h2>

            <p className="mt-4 text-green-100 leading-7">
              Fresh vegetables, fruits, herbs and quality groceries
              delivered directly to your doorstep with freshness and care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-green-300">Home</a></li>
              <li><a href="#shop" className="hover:text-green-300">Shop</a></li>
              <li><a href="#about" className="hover:text-green-300">About</a></li>
              <li><a href="#contact" className="hover:text-green-300">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Contact Us
            </h3>

            <ul className="space-y-3 text-green-100">
              <li> +254 753697728</li>
              <li>✉ info@chegegreens.co.ke</li>
              <li> Nairobi, Kenya</li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Business Hours
            </h3>

            <ul className="space-y-3 text-green-100">
              <li>Monday – Friday</li>
              <li>8:00 AM – 6:00 PM</li>
              <li>Saturday: 8:00 AM – 4:00 PM</li>
            
            </ul>
          </div>

        </div>

        <hr className="border-green-700 my-10" />

        <div className="text-center text-green-200">
          © 2026 Chege Greens. Fresh Today. Healthy Tommorow
        </div>

      </div>
    </footer>
  );
}