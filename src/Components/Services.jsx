import React from 'react'
import { motion } from "framer-motion";
import { IoMdStar } from "react-icons/io";
// import { useForm } from "react-hook-form";

import { slideUpVeriants } from "./animation";
import { Link } from "react-router";
import {
  Avatar,
  Card,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
  Rating,
  RatingStar,
} from "flowbite-react";




const Services = () => {



  const products = [
    {
      image: "c.png",
      name: "Apple Watch Series 7 GPS, Aluminium Case",
      price: "$599",
    },
    {
      image: "b.png",
      name: "Apple Watch Series 7 GPS, Starlight Sport",
      price: "$599",
    },
    {
      image: "a.png",
      name: "Apple Watch Series 7 GPS, Sport Edition",
      price: "$599",
    },
    {
      image: "d.jpg",
      name: "Apple Watch Series 7 GPS, Premium Edition",
      price: "$599",
    },
    {
      image: "e.jpg",
      name: "Apple Watch Series 7 GPS, Classic Edition",
      price: "$599",
    },
    {
      image: "f.jpg",
      name: "Apple Watch Series 7 GPS, Modern Edition",
      price: "$599",
    },

    {
      image: "g.jpg",
      name: "Apple Watch Series 7 GPS, Starlight Sport",
      price: "$599",
    }, {
      image: "i.jpg",
      name: "Apple Watch Series 7 GPS, Starlight Sport",
      price: "$599",
    }, {
      image: "j.jpg",
      name: "Apple Watch Series 7 GPS, Starlight Sport",
      price: "$599",
    }, {
      image: "k.jpg",
      name: "Apple Watch Series 7 GPS, Starlight Sport",
      price: "$599",
    }, {
      image: "l.jpg",
      name: "Apple Watch Series 7 GPS, Starlight Sport",
      price: "$599",
    }, {
      image: "one.png",
      name: "Apple Watch Series 7 GPS, Starlight Sport",
      price: "$599",
    }, {
      image: "j.jpg",
      name: "Apple Watch Series 7 GPS, Starlight Sport",
      price: "$599",
    }, {
      image: "onee.jpg",
      name: "Apple Watch Series 7 GPS, Starlight Sport",
      price: "$599",
    }, {
      image: "onee.jpg",
      name: "Apple Watch Series 7 GPS, Starlight Sport",
      price: "$599",
    },
  ];
  return (
    <>
      <section
        id="products"
        className="bg-amber-50 px-5 pb-16 sm:px-8 md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Featured Products
            </h2>

            <p className="mt-3 text-gray-600">
              Check out some of our popular products.
            </p>
          </div>


          <Link to='/about'>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {products.map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -8 }}
                  className="h-full"
                >
                  <Card className="h-full overflow-hidden shadow-md transition hover:shadow-2xl">

                    <img
                      src={`/${product.image}`}
                      alt={product.name}
                      className="h-56 w-full object-contain sm:h-64"
                    />

                    <div className="flex h-full flex-col">

                      <h5 className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl">
                        {product.name}
                      </h5>

                      <div className="mb-5 mt-3 flex items-center">
                        <Rating>
                          <RatingStar />
                          <RatingStar />
                          <RatingStar />
                          <RatingStar />
                          <RatingStar />
                        </Rating>

                        <span className="ml-3 rounded bg-cyan-100 px-2.5 py-0.5 text-xs font-semibold text-cyan-800">
                          5.0
                        </span>
                      </div>

                      <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                        <span className="text-2xl font-bold text-gray-900">
                          {product.price}
                        </span>

                        <button
                          type="button"
                          className="rounded-lg bg-cyan-700 px-5 py-2.5 text-center text-sm font-medium text-white transition hover:bg-cyan-800"
                        >
                          Add to cart
                        </button>

                      </div>

                    </div>
                  </Card>
                </motion.div>
              ))}


            </div>
          </Link>



        </div>

      </section>
    </>
  )
}

export default Services
