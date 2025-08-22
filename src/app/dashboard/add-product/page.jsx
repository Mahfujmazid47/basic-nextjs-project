"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function AddProduct() {
    const { data: session, status } = useSession();
    const router = useRouter();

    // সব hooks top-level এ
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        price: "",
        description: "",
        image: "",
        rating: "",
        stock: "",
    });

    // redirect যদি login না থাকে
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
        }
    }, [status, router]);

    // session loading হলে spinner দেখাও
    if (status === "loading") {
        return (
            <div className="flex justify-center items-center h-screen">
                <span className="loading loading-spinner text-primary loading-xl"></span>
            </div>
        );
    }

    // যদি লগইন না থাকে, কিছু render করো না (hooks ঠিক আছে)
    if (status === "unauthenticated") return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch("https://basic-nextjs-project-dun.vercel.app/api/product", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...formData, email: session.user.email }),
        });

        const data = await res.json();
        console.log(data);

        if (res.ok) {
            toast.success("✅ Product Added Successfully!");
            router.push("/products");
        } else {
            toast.error("❌ Failed to add product");
        }
    };

    return (
        <div className="bg-gradient-to-br from-primary/5 to-secondary/5 py-24">
            <div className="max-w-3xl mx-auto p-8 bg-base-100 shadow-xl rounded-2xl">
                <h2 className="text-3xl font-bold mb-6 text-center">Add New Product</h2>

                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    {/* Name */}
                    <div className="form-control">
                        <label className="label font-semibold">Product Name</label>
                        <input
                            type="text"
                            name="name"
                            className="input input-bordered w-full"
                            placeholder="Product Name"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Category */}
                    <div className="form-control">
                        <label className="label font-semibold">Category</label>
                        <input
                            type="text"
                            name="category"
                            className="input input-bordered w-full"
                            placeholder="Category"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Price */}
                    <div className="form-control">
                        <label className="label font-semibold">Price ($)</label>
                        <input
                            type="number"
                            name="price"
                            className="input input-bordered w-full"
                            placeholder="Price"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Stock */}
                    <div className="form-control">
                        <label className="label font-semibold">Stock</label>
                        <input
                            type="number"
                            name="stock"
                            className="input input-bordered w-full"
                            placeholder="Available Stock"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Rating */}
                    <div className="form-control">
                        <label className="label font-semibold">Rating</label>
                        <input
                            type="number"
                            step="0.1"
                            min="0"
                            max="5"
                            name="rating"
                            className="input input-bordered w-full"
                            placeholder="Rating (0-5)"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Image URL */}
                    <div className="form-control md:col-span-2">
                        <label className="label font-semibold">Image URL</label>
                        <input
                            type="url"
                            name="image"
                            className="input input-bordered w-full"
                            value="https://images.unsplash.com/photo-1622574372197-b8e9fe9f522c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFNtYXJ0JTIwTEVEJTIwQnVsYnxlbnwwfHwwfHx8MA%3D%3D"
                            readOnly
                        />
                    </div>

                    {/* Description */}
                    <div className="form-control md:col-span-2">
                        <label className="label font-semibold">Description</label>
                        <textarea
                            name="description"
                            className="textarea textarea-bordered w-full"
                            placeholder="Product description..."
                            rows="4"
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>

                    {/* Submit */}
                    <div className="md:col-span-2 flex justify-center">
                        <button type="submit" className="btn btn-primary hover:scale-103 transition duration-300 rounded w-full">
                            Add Product
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
