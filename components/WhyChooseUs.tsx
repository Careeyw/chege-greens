const features = [
  {
    title: "Farm Fresh Produce",
    description:
      "Fresh vegetables harvested daily to ensure maximum freshness and nutrition.",
  },
  {
    title: "Fast Delivery",
    description:
      "We deliver your groceries quickly and safely to your doorstep.",
  },
  {
    title: "Secure Payments",
    description:
      "Pay confidently with secure payment options including M-Pesa.",
  },
  {
    title: "Quality Guaranteed",
    description:
      "Every product is carefully selected to meet our high quality standards.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* About Chege Greens */}
          <div>
            <h2 className="text-4xl font-semibold text-[#1B4D3E]">
              About Us
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-600 text-justify">
              Chege Greens is your trusted online grocery store dedicated to
              delivering fresh vegetables, fruits, herbs and quality farm
              produce directly to your doorstep. We believe everyone deserves
              access to healthy, affordable and farm-fresh food. By partnering
              with trusted local farmers, we ensure every order meets the
              highest standards of freshness, quality and value while making
              grocery shopping simple, convenient and reliable.
            </p>
          </div>

          {/* Why Choose Chege Greens */}
          <div>
            <h3 className="text-2xl italic font-medium text-[#1B4D3E]">
              Why Choose Chege Greens
            </h3>

            <p className="mt-3 text-gray-600">
              We are committed to providing fresh, healthy, affordable produce
              with exceptional customer service.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="bg-green-50 rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
                >
                  <h4 className="text-lg font-semibold text-[#1B4D3E]">
                    {feature.title}
                  </h4>

                  <p className="mt-3 text-gray-600 text-sm leading-6">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}