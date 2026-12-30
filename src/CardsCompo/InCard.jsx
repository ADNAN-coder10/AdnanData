import React from "react";
import { motion } from "framer-motion";
import { Card as FlowbiteCard } from "flowbite-react";
import {
  leftInVariants,
  RightInVeriants,
} from "../Components/animation";

const products = [
  {
    img: "/a.png",
    name: "Premium Shopping",
    price: "$500",
  },
  {
    img: "/b.png",
    name: "Premium Shopping",
    price: "$200",
  },
  {
    img: "/c.png",
    name: "Premium Shopping",
    price: "$400",
  },
];

const wallets = [
  {
    name: "MetaMask",
    description: "Popular crypto wallet",
    icon: "🦊",
    bg: "bg-orange-100",
    hover: "hover:border-orange-400 hover:bg-orange-50",
  },
  {
    name: "Coinbase Wallet",
    description: "Secure digital wallet",
    icon: "🔵",
    bg: "bg-blue-100",
    hover: "hover:border-blue-400 hover:bg-blue-50",
  },
  {
    name: "Opera Wallet",
    description: "Fast & convenient",
    icon: "🔴",
    bg: "bg-red-100",
    hover: "hover:border-red-400 hover:bg-red-50",
  },
  {
    name: "WalletConnect",
    description: "Connect supported wallets",
    icon: "🔷",
    bg: "bg-indigo-100",
    hover: "hover:border-indigo-400 hover:bg-indigo-50",
  },
  {
    name: "Fortmatic",
    description: "Easy wallet connection",
    icon: "🟣",
    bg: "bg-purple-100",
    hover: "hover:border-purple-400 hover:bg-purple-50",
  },
];

const InCard = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-br from-amber-50 via-white to-orange-100">

      {/* ================= BACKGROUND DECORATION ================= */}

      <div className="pointer-events-none fixed left-[-150px] top-20 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl" />

      <div className="pointer-events-none fixed bottom-0 right-[-150px] h-96 w-96 rounded-full bg-orange-300/20 blur-3xl" />


      {/* ================= HERO ================= */}

      <section className="relative px-4 py-10 sm:px-6 sm:py-14 md:py-20 lg:px-12">

        <div className="mx-auto max-w-7xl">

          {/* Heading */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={leftInVariants}
            className="mx-auto max-w-3xl text-center"
          >

            <span className="inline-block rounded-full bg-amber-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-amber-700">
              Premium Shopping
            </span>

            <h1 className="mt-5 font-serif text-4xl font-bold leading-tight text-gray-900 sm:text-5xl md:text-6xl">
              Welcome to
              <span className="block text-amber-600">
                Our Store
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base md:text-lg">
              Discover premium products at amazing prices with a
              simple, secure and beautiful shopping experience.
            </p>

          </motion.div>


          {/* ================= PRODUCT SECTION ================= */}

          <div className="mt-12 grid gap-8 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">

            {products.map((product, index) => (

              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={
                  index % 2 === 0
                    ? RightInVeriants
                    : leftInVariants
                }
                className="group"
              >

                <FlowbiteCard className="h-full overflow-hidden rounded-3xl border-0 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

                  {/* Product Image */}

                  <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-amber-50 to-orange-100 sm:h-64">

                    <div className="absolute h-40 w-40 rounded-full bg-amber-300/20 blur-2xl" />

                    <img
                      src={product.img}
                      alt={product.name}
                      className="relative z-10 h-full w-full object-contain p-6 drop-shadow-xl transition duration-500 group-hover:scale-110"
                    />

                  </div>


                  {/* Product Info */}

                  <div className="mt-5">

                    <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
                      Premium Product
                    </span>

                    <h2 className="mt-2 text-xl font-bold text-gray-900 sm:text-2xl">
                      {product.name}
                    </h2>

                    <div className="mt-4 flex items-center justify-between">

                      <div>
                        <p className="text-xs text-gray-400">
                          Starting from
                        </p>

                        <p className="text-2xl font-bold text-gray-900">
                          {product.price}
                        </p>
                      </div>

                      <button
                        type="button"
                        className="rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600 active:scale-95"
                      >
                        Buy Now
                      </button>

                    </div>

                  </div>

                </FlowbiteCard>

              </motion.div>

            ))}

          </div>


          {/* ================= PAYMENT SECTION ================= */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={leftInVariants}
            className="mx-auto mt-14 max-w-2xl sm:mt-20"
          >

            <FlowbiteCard className="rounded-3xl border-0 shadow-2xl">

              {/* Header */}

              <div className="text-center">

                <span className="inline-block rounded-full bg-green-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-700">
                  Secure Checkout
                </span>

                <h2 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
                  Choose Your Wallet
                </h2>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                  Select your preferred wallet to continue
                  with your purchase.
                </p>

              </div>


              {/* Wallet List */}

              <div className="mt-7 space-y-3">

                {wallets.map((wallet, index) => (

                  <button
                    key={index}
                    type="button"
                    className={`group flex w-full items-center rounded-2xl border border-gray-200 bg-gray-50 p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-4 ${wallet.hover}`}
                  >

                    {/* Icon */}

                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl sm:h-12 sm:w-12 ${wallet.bg}`}
                    >
                      {wallet.icon}
                    </div>


                    {/* Text */}

                    <div className="ml-3 min-w-0 flex-1 sm:ml-4">

                      <h3 className="truncate text-sm font-bold text-gray-900 sm:text-base">
                        {wallet.name}
                      </h3>

                      <p className="truncate text-xs text-gray-500 sm:text-sm">
                        {wallet.description}
                      </p>

                    </div>


                    {/* Arrow */}

                    <span className="ml-2 text-lg text-gray-400 transition duration-300 group-hover:translate-x-1 group-hover:text-gray-700">
                      →
                    </span>

                  </button>

                ))}

              </div>


              {/* Security Message */}

              <div className="mt-6 flex gap-3 rounded-2xl bg-amber-50 p-4">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-100">
                  🔒
                </div>

                <div>

                  <h3 className="text-sm font-bold text-gray-800">
                    Secure & Private
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Your payment information remains private
                    and protected during checkout.
                  </p>

                </div>

              </div>

            </FlowbiteCard>

          </motion.div>

        </div>

      </section>


      {/* ================= FEATURES ================= */}

      <section className="border-t border-amber-100 bg-white px-4 py-12 sm:px-6 md:py-16 lg:px-12">

        <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-3">

          {/* Feature 1 */}

          <div className="rounded-3xl bg-amber-50 p-6 text-center transition hover:-translate-y-1 hover:shadow-lg">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-2xl">
              🔒
            </div>

            <h3 className="mt-4 font-bold text-gray-900">
              Secure Payment
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Your payment details stay safe and protected.
            </p>

          </div>


          {/* Feature 2 */}

          <div className="rounded-3xl bg-orange-50 p-6 text-center transition hover:-translate-y-1 hover:shadow-lg">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
              ⚡
            </div>

            <h3 className="mt-4 font-bold text-gray-900">
              Fast Checkout
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Complete your purchase quickly and easily.
            </p>

          </div>


          {/* Feature 3 */}

          <div className="rounded-3xl bg-yellow-50 p-6 text-center transition hover:-translate-y-1 hover:shadow-lg">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100 text-2xl">
              ⭐
            </div>

            <h3 className="mt-4 font-bold text-gray-900">
              Premium Experience
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Enjoy a modern and smooth shopping experience.
            </p>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="bg-gray-900 px-4 py-8 text-center">

        <h2 className="font-serif text-xl font-bold text-white">
          Premium Shopping
        </h2>

        <p className="mt-2 text-sm text-gray-400">
          Shop smarter. Shop better.
        </p>

      </footer>

    </main>
  );
};

export default InCard;