import React from "react";
import Link from "next/link";
import AppCard from "../components/ui/Appcard";

// ✅ Server-side data fetch function
const getApps = async () => {
 
    const res = await fetch("http://localhost:3000/data.json", {
      
    });

    

    return res.json();
  
    
    return [];
  }


// ✅ Server Component
const TrendingApps = async ({ filter }) => {
  const apps = await getApps();

  return (
    <div className="container mx-auto my-[60px]">
      {/* Header */}
      <div className="mb-8 text-center">
        <h2 className="font-bold text-4xl">
          {filter === "home" ? "All Apps" : "Trending Apps"}
        </h2>
        <p className="text-gray-600">
          Explore our most popular and trending applications.
        </p>
      </div>

      {/* Apps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {apps
          ?.slice(0, filter === "home" ? 9 : apps.length - 1)
          .map((app, ind) => (
            <AppCard app={app} key={app.id || ind} />
          ))}
      </div>

      {/* Button */}
      <div className="text-center mt-4">
        <Link href="/apps">
          <button className="btn bg-purple-500 text-white px-6 py-2 rounded">
            View All
          </button>
        </Link>
      </div>
    </div>
  );
};

export default TrendingApps;