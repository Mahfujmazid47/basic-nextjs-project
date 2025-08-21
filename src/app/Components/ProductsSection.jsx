import React from "react";
// import products from "../data/products.json"; // তোমার products.json ফাইলের path ঠিক করে দাও
import Image from "next/image";
import Link from "next/link";

const ProductsSection = () => {

    const products = [
        {
            "product_id": 1,
            "name": "Wireless Headphones",
            "category": "Electronics",
            "price": 79.99,
            "description": "High-quality wireless headphones with noise cancellation and 30 hours battery life.",
            "image": "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8V2lyZWxlc3MlMjBIZWFkcGhvbmVzfGVufDB8fDB8fHww",
            "rating": 4.6,
            "stock": 25
        },
        {
            "product_id": 2,
            "name": "Smartwatch Pro",
            "category": "Electronics",
            "price": 129.99,
            "description": "Stylish smartwatch with heart rate monitor, fitness tracking, and customizable watch faces.",
            "image": "https://images.unsplash.com/photo-1715418635878-7881e87a8cce?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8U21hcnR3YXRjaCUyMFByb3xlbnwwfHwwfHx8MA%3D%3D",
            "rating": 4.4,
            "stock": 40
        },
        {
            "product_id": 3,
            "name": "Gaming Mouse RGB",
            "category": "Accessories",
            "price": 39.99,
            "description": "Ergonomic gaming mouse with customizable RGB lighting and adjustable DPI up to 16000.",
            "image": "https://images.unsplash.com/photo-1616296425622-4560a2ad83de?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8R2FtaW5nJTIwTW91c2UlMjBSR0J8ZW58MHx8MHx8fDA%3D",
            "rating": 4.7,
            "stock": 60
        },
        {
            "product_id": 4,
            "name": "Classic Sneakers",
            "category": "Fashion",
            "price": 59.99,
            "description": "Comfortable and stylish sneakers made from breathable materials for all-day wear.",
            "image": "https://images.unsplash.com/photo-1651013691313-81b822df0044?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q2xhc3NpYyUyMFNuZWFrZXJzfGVufDB8fDB8fHww",
            "rating": 4.3,
            "stock": 35
        },
        {
            "product_id": 5,
            "name": "Leather Backpack",
            "category": "Fashion",
            "price": 89.99,
            "description": "Premium leather backpack with multiple compartments and laptop sleeve.",
            "image": "https://images.unsplash.com/photo-1622560481156-01fc7e1693e6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TGVhdGhlciUyMEJhY2twYWNrfGVufDB8fDB8fHww",
            "rating": 4.5,
            "stock": 18
        },
        {
            "product_id": 6,
            "name": "4K Ultra HD TV",
            "category": "Electronics",
            "price": 499.99,
            "description": "55-inch 4K Ultra HD Smart TV with vibrant colors and streaming apps built-in.",
            "image": "https://images.unsplash.com/photo-1601944179066-29786cb9d32a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8NEslMjBVbHRyYSUyMEhEJTIwVFZ8ZW58MHx8MHx8fDA%3D",
            "rating": 4.8,
            "stock": 12
        },
        {
            "product_id": 7,
            "name": "DSLR Camera",
            "category": "Electronics",
            "price": 699.99,
            "description": "Professional DSLR camera with 24.2MP sensor, 4K video recording, and dual lens kit.",
            "image": "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RFNMUiUyMENhbWVyYXxlbnwwfHwwfHx8MA%3D%3D",
            "rating": 4.9,
            "stock": 10
        },
        {
            "product_id": 8,
            "name": "Coffee Maker",
            "category": "Home Appliances",
            "price": 119.99,
            "description": "Automatic coffee maker with programmable settings and thermal carafe.",
            "image": "https://images.unsplash.com/photo-1458060390477-1b8bc1cfe017?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Q29mZmVlJTIwTWFrZXJ8ZW58MHx8MHx8fDA%3D",
            "rating": 4.4,
            "stock": 22
        },
        {
            "product_id": 9,
            "name": "Office Chair",
            "category": "Furniture",
            "price": 199.99,
            "description": "Ergonomic office chair with lumbar support, adjustable height, and 360-degree swivel.",
            "image": "https://images.unsplash.com/photo-1658046157320-36577125b29b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fE9mZmljZSUyMENoYWlyfGVufDB8fDB8fHww",
            "rating": 4.5,
            "stock": 30
        },
        {
            "product_id": 10,
            "name": "Running Shoes",
            "category": "Fashion",
            "price": 69.99,
            "description": "Lightweight running shoes designed for performance and comfort during long runs.",
            "image": "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8UnVubmluZyUyMFNob2VzfGVufDB8fDB8fHww",
            "rating": 4.6,
            "stock": 50
        },
        {
            "product_id": 11,
            "name": "Bluetooth Speaker",
            "category": "Electronics",
            "price": 49.99,
            "description": "Portable Bluetooth speaker with deep bass, waterproof design, and 12-hour playtime.",
            "image": "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Qmx1ZXRvb3RoJTIwU3BlYWtlcnxlbnwwfHwwfHx8MA%3D%3D",
            "rating": 4.7,
            "stock": 45
        },
        {
            "product_id": 12,
            "name": "Modern Sofa",
            "category": "Furniture",
            "price": 899.99,
            "description": "Stylish modern sofa with premium fabric and comfortable cushions, perfect for any living room.",
            "image": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TW9kZXJuJTIwU29mYXxlbnwwfHwwfHx8MA%3D%3D",
            "rating": 4.8,
            "stock": 8
        }
    ];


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
                            key={product.id}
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
                                    <button className="btn btn-primary w-full">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                    <button className="w-full mx-auto py-14">
                    <Link className="btn btn-primary rounded" href={"/"}>See all Products</Link>
                    </button>

            </div>
        </section>
    );
};

export default ProductsSection;
