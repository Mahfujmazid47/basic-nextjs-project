import { collectionNameObj, dbConnect } from '@/library/dbConnect';
import { ObjectId } from 'mongodb';
import React from 'react';
import Image from "next/image";

const serviceDetailsPage = async ({ params }) => {

    const p = await params;
    const productsCollection = dbConnect(collectionNameObj.productsCollection);
    const product = await productsCollection.findOne({ _id: new ObjectId(p.id) });

    if (!product) {
        return <p className="text-center text-xl text-red-500 font-semibold mt-10">Product not found</p>;
    };

    return (
        <div className='py-24 bg-gradient-to-br from-primary/5 to-secondary/5'>
            <div className="max-w-6xl mx-auto p-6">
                {/* Title */}
                <h1 className="text-3xl font-bold mb-6 text-center">Product Details</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-base-100 shadow-md rounded-xl p-6">
                    {/* Image */}
                    <div className="flex items-center justify-center">
                        <Image
                            src={product.image}
                            alt={product.name}
                            width={400}
                            height={400}
                            className="rounded-xl shadow-md"
                        />
                    </div>

                    {/* Info Section */}
                    <div>
                        <h2 className="text-2xl font-bold mb-3">{product.name}</h2>
                        <p className=" mb-4">{product.description}</p>

                        <p className="text-xl font-semibold text-green-600 mb-2">
                            Price: ${product.price}
                        </p>

                        <p className="text-lg mb-2">
                            Category: <span className="font-medium">{product.category}</span>
                        </p>

                        <p className="text-lg mb-2">
                            Rating: ⭐ {product.rating}
                        </p>

                        <p className="text-lg mb-2">
                            Stock:{" "}
                            {product.stock > 0 ? (
                                <span className="text-green-500 font-semibold">In Stock</span>
                            ) : (
                                <span className="text-red-500 font-semibold">Out of Stock</span>
                            )}
                        </p>

                        <p className="text-gray-700 mb-4">
                            Brand: <span className="font-medium">{product.brand}</span>
                        </p>

                        {/* Buttons */}
                        <div className="flex gap-4 mt-6">
                            <button className="bg-primary btn text-white px-5 py-2 rounded-lg hover:scale-105 duration-300 transition">
                                Add to Cart
                            </button>
                            <button className="btn btn-outline text-primary px-5 py-2 rounded-lg hover:bg-primary hover:text-white duration-300 transition">
                                Buy Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default serviceDetailsPage;