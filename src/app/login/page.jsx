"use client";
import React from "react";
import { signIn } from "next-auth/react"
import { useForm } from "react-hook-form";
import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import SocialLogin from "./Components/SocialLogin";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();


  const onSubmit = async (data) => {
    const { email, password } = data;
    toast("Submitting...");

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false, // 🔑 redirect false করতে হবে, নাহলে toast show হবে না
        callbackUrl: "/products"
      });

      if (res.ok) {
        toast.success("Login successful 🎉");
        router.push("/products");
        reset();
      } else {
        toast.error("Invalid email or password ❌");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong, try again later");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="card w-full max-w-md shadow-2xl bg-base-100">
        <div className="card-body">
          <h2 className="text-2xl font-bold text-center mb-4">Login</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div className="form-control">
              <label className="label font-medium">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="input input-bordered w-full"
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && (
                <span className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Password */}
            <div className="form-control relative">
              <label className="label font-medium">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="input input-bordered w-full"
                {...register("password", { required: "Password is required" })}
              />
              {errors.password && (
                <span className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </span>
              )}

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 text-xl"
              >
                {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
              </button>

            </div>

            <button type="submit" className="btn rounded btn-primary w-full hover:scale-103 transition">
              Login
            </button>

            {/* <div className="divider">OR</div>
            <SocialLogin></SocialLogin> */}

          </form>
          <p className="text-center mt-4">
            Don't have an account?{" "}
            <a href="/register" className="text-primary font-semibold">
              Register
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
