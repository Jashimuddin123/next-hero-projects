
"use client";
import Link from "next/link";

const blogsLinks = [
  {
    slug: "child-labor-awareness",
    title: "Child Labor Awareness in the Textile Industry",
    descriptions:
      "Highlighting the importance of addressing child labor in the textile industry and the need for ethical practices.",
    image: "https://i.ibb.co/Jj1L956p/card1.jpg",
  },
  {
    slug: "impact-of-child-labor",
    title: "The Impact of Child Labor on Education",
    descriptions:
      "Exploring how child labor deprives children of an education and the long-term effects on their futures.",
    image: "https://i.ibb.co/mVPVS2kH/card2.jpg",
  },
  {
    slug: "combatting-child-labor",
    title: "Combatting Child Labor in Agriculture",
    descriptions:
      "An in-depth look at the prevalence of child labor in agriculture and the strategies being implemented to stop it.",
    image: "https://i.ibb.co/93Zfgy13/card3.webp",
  },
  {
    slug: "global-response-to-child-labor",
    title: "Global Response to Child Labor",
    descriptions:
      "An examination of global policies and organizations working towards eliminating child labor worldwide.",
    image: "https://i.ibb.co.com/rfyYX2wL/card4.jpg",
  },
  {
    slug: "child-labor-in-manufacturing",
    title: "Child Labor in Manufacturing Industries",
    descriptions:
      "Discussing the hidden prevalence of child labor in manufacturing industries and its ethical implications.",
    image: "https://i.ibb.co.com/27mwzqmw/card5.webp",
  },
  {
    slug: "corporate-responsibility-child-labor",
    title: "Corporate Responsibility in Ending Child Labor",
    descriptions:
      "Exploring the role of corporations in eliminating child labor from their supply chains and promoting fair labor practices.",
    image: "https://i.ibb.co.com/WW2yNqjr/card6.jpg",
  },
];
// export const metadata = {
//   title: "Blogs",
//   description: "BLOGS HERE"
// };

export default function Page() {
 
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {blogsLinks.map((blog) => (
        <div
          key={blog.slug}
          className="max-w-sm rounded overflow-hidden shadow-lg bg-white"
        >
          <img className="w-full h-56 object-cover" src={blog.image} alt={blog.title} />
          <div className="px-6 py-4">
            <h2 className="text-xl font-semibold text-gray-800">{blog.title}</h2>
            <p className="text-gray-600 text-sm mt-2">{blog.descriptions}</p>
          </div>
          <div className="px-6 pb-4">
            <Link href={`/blogs/${blog.slug}`}>
              <button className="text-white bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded-full">
                Show Details
              </button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
