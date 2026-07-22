import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-r from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col-reverse lg:flex-row items-center gap-12">

        {/* Left Side */}
        <div className="flex-1">

       
          <h1 className="mt-6 text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Fresh Today,
            <br />
            <span className="text-green-700">
              Healthy Tomorrow
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            We supply premium quality vegetables harvested fresh
            every day. From leafy greens to fresh herbs and colorful
            vegetables, Chege Greens brings healthy living directly
            to your doorstep.
          </p>

          <div className="mt-10 flex gap-4 flex-wrap">

           

          </div>

        </div>

        {/* Right Side */}

        <div className="flex-1">

          <Image
            src="/images/greens.PNG"
            alt="Fresh Vegetables"
            width={700}
            height={700}
            className="rounded-3xl shadow-2xl"
            priority
          />

        </div>

      </div>
    </section>
  );
}