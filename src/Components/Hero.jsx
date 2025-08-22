import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <div>
      <div
        className="hero min-h-screen relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/60"></div>

        {/* Hero content */}
        <div className="text-neutral-content relative z-10 max-w-2xl px-6">
          <h1 className="mb-5 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            Upgrade Your Style with <span className="text-primary">NextCart</span>
          </h1>
          <p className="mb-5 md:text-xl text-gray-200">
            Discover the latest trends in fashion and electronics. Premium quality products at the best prices, just a click away.
          </p>
          <div className="flex gap-4">
            <Link href={"/products"}>
              <button className="btn btn-primary px-6">Shop Now</button>
            </Link>
            {/* <button className="btn btn-outline text-white border-white hover:bg-white hover:text-black px-6">
              Explore Deals
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
