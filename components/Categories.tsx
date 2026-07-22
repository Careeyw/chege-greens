import Image from "next/image";
import Link from "next/link";
const categories = [
  {
    name: "Leafy Greens",
    image: "/images/categories/leafy-greens.AVIF",
  },
  {
    name: "Vegetables",
    image: "/images/categories/vegetables.WEBP",
  },
  {
    name: "Herbs",
    image: "/images/categories/herbs.WEBP",
  },
  {
    name: "Fruits",
    image: "/images/categories/fruits.WEBP",
  },
];

export default function Categories() {
  return (
   <section id="shop" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-gray-900">
          Shop by Category
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Fresh produce carefully selected for your family.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">

          {categories.map((category) => (

           <Link
  key={category.name}
  href={`/shop?category=${encodeURIComponent(category.name)}`}
  className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2 block"
>
              <Image
                src={category.image}
                alt={category.name}
                width={400}
                height={300}
                className="w-full h-60 object-cover"
              />

              <div className="p-6">
               <h3 className="mt-4 text-xl font-bold text-[#1B4D3E]">
  {category.name}
</h3>
              </div>

            </Link>

          ))}

        </div>

      </div>
    </section>
  );
}