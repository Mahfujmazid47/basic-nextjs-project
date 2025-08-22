import React from "react";
// import products from "../data/products.json"; // তোমার products.json ফাইলের path ঠিক করে দাও
import Image from "next/image";
import Link from "next/link";
import { collectionNameObj, dbConnect } from "@/library/dbConnect";

const ProductsSection = async () => {

    const productsCollection = await dbConnect(collectionNameObj.productsCollection);
    const products = await productsCollection.find({}).limit(8).toArray();
    console.log(products);


    return (
        <section className="py-12 bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section Title */}
                <h2 className="text-3xl md:text-4xl font-bold  mb-10 text-center">
                    Product Highlights
                </h2>

                {/* Products Grid */}
                <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {products.map((product) => (
                        <div
                            key={product.product_id}
                            className="bg-base-100 shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 flex flex-col"
                        >
                            {/* Product Image */}
                            <div className="relative w-full h-52">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Product Info */}
                            <div className="p-5 flex flex-col flex-grow">
                                <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                                    {product.name}
                                </h3>
                                <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                                    {product.description}
                                </p>

                                <div className="mt-auto">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-xl font-bold text-primary">
                                            ${product.price}
                                        </span>
                                        <span className="text-sm text-yellow-500">
                                            ⭐ {product.rating}
                                        </span>
                                    </div>
                                    <Link href={`/products/${product._id}`} className="btn rounded hover:scale-105 duration-300 transition btn-primary w-full">
                                        Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <button className="w-full mx-auto py-14">
                    <Link className="btn btn-primary hover:scale-105 duration-300 transition rounded" href={"/products"}>See all Products</Link>
                </button>

            </div>
        </section>
    );
};

export default ProductsSection;
