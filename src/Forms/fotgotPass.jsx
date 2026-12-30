import React from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

import {
  leftInVariants,
  RightInVeriants,
  slideUpVeriants,
} from "../Components/animation";

const ForgotPass = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    console.log(data);

    // API call can be added here

    alert("Password reset link has been sent!");

    navigate("/a");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-amber-50 via-white to-orange-100 px-4 py-8 sm:px-6 md:py-12">

      {/* ================= BACKGROUND DECORATION ================= */}

      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-orange-300/20 blur-3xl" />


      {/* ================= MAIN CONTAINER ================= */}

      <div className="relative mx-auto flex min-h-[85vh] max-w-5xl items-center justify-center">

        <div className="grid w-full overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">


          {/* ================= LEFT CONTENT ================= */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={RightInVeriants}
            className="flex flex-col justify-center p-6 sm:p-10 lg:p-14"
          >

            {/* Small heading */}

            <span className="mb-3 inline-block w-fit rounded-full bg-amber-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
              Account Recovery
            </span>


            {/* Main heading */}

            <motion.h1
              variants={slideUpVeriants}
              className="font-serif text-4xl font-bold leading-tight text-gray-900 sm:text-5xl"
            >
              Forgot your
              <span className="block text-amber-600">
                password?
              </span>
            </motion.h1>


            <p className="mt-4 max-w-md text-sm leading-6 text-gray-500 sm:text-base">
              Don't worry. Enter your registered email address and
              we'll help you recover your account.
            </p>


            {/* ================= FORM ================= */}

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-8"
            >

              {/* Name */}

              <div className="mb-5">

                <label
                  htmlFor="Name"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Full Name
                </label>

                <input
                  id="Name"
                  type="text"
                  placeholder="Enter your full name"
                  {...register("Name", {
                    required: "Please enter your name",
                    minLength: {
                      value: 3,
                      message: "Name must be at least 3 characters",
                    },
                    maxLength: {
                      value: 20,
                      message: "Name cannot exceed 20 characters",
                    },
                  })}
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
                    errors.Name
                      ? "border-red-400 bg-red-50 focus:ring-2 focus:ring-red-100"
                      : "border-gray-200 bg-gray-50 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-100"
                  }`}
                />

                {errors.Name && (
                  <p className="mt-1.5 text-xs font-medium text-red-500">
                    {errors.Name.message}
                  </p>
                )}

              </div>


              {/* Email */}

              <div className="mb-6">

                <label
                  htmlFor="Email"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Email Address
                </label>

                <input
                  id="Email"
                  type="email"
                  placeholder="example@gmail.com"
                  {...register("Email", {
                    required: "Please enter your email",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email address",
                    },
                  })}
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
                    errors.Email
                      ? "border-red-400 bg-red-50 focus:ring-2 focus:ring-red-100"
                      : "border-gray-200 bg-gray-50 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-100"
                  }`}
                />

                {errors.Email && (
                  <p className="mt-1.5 text-xs font-medium text-red-500">
                    {errors.Email.message}
                  </p>
                )}

              </div>


              {/* Submit */}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3.5 font-bold text-white shadow-lg transition duration-300 hover:from-amber-600 hover:to-orange-600 hover:shadow-xl active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? "Sending..."
                  : "Send Reset Link →"}
              </button>


              {/* Back to Login */}

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="mt-5 w-full text-center text-sm font-semibold text-gray-500 transition hover:text-amber-600"
              >
                ← Back to Login
              </button>

            </form>

          </motion.div>


          {/* ================= RIGHT IMAGE ================= */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={leftInVariants}
            className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-gradient-to-br from-amber-400 via-orange-500 to-orange-600 p-8 sm:min-h-[400px] md:min-h-full"
          >

            {/* Decorative circles */}

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />

            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/10" />

            <div className="relative z-10 text-center">

              <motion.img
                whileHover={{ scale: 1.05, rotate: 1 }}
                transition={{ duration: 0.4 }}
                src="/girl2.png"
                alt="Password recovery"
                className="mx-auto w-52 object-contain drop-shadow-2xl sm:w-64 md:w-72 lg:w-80"
              />

              <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                We've got you!
              </h2>

              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-white/80">
                Follow a few simple steps and get back into
                your account.
              </p>

            </div>

          </motion.div>

        </div>

      </div>

    </main>
  );
};

export default ForgotPass;