// import React from 'react'
// import { Card } from "flowbite-react";
// import { motion } from 'framer-motion';
// import { IoMdStar } from "react-icons/io";
// import { Rating, RatingStar } from "flowbite-react";
// import { useForm } from 'react-hook-form'

// import {
//   Avatar,
//   Dropdown,
//   DropdownDivider,
//   DropdownHeader,
//   DropdownItem,
//   Navbar,
//   NavbarBrand,
//   NavbarCollapse,
//   NavbarLink,
//   NavbarToggle,
// } from "flowbite-react";
// import { slideUpVeriants } from './animation';




// const LandingPage = () => {



//   const { register, handleSubmit, formState: { errors } } = useForm();


//   const onSubmit = (data) => {
//     console.log(data);
//   }


















//   return (
//     <>
//       {/* <div>
//         <h1 className="text-3xl font-bold underline"> Landing Page?</h1>
//     </div> */}

//       <header>
//         <div className='Navbar'>
//           <nav className="  fixed  md:w-7xl sm:w-2xl w-100 md:z-20 md:top-10 top-7 md:left-30 left-10 border-b rounded-4xl dark:border-gray-600">
//             <Navbar fluid rounded >
//               <NavbarBrand href="#">
//                 <img src="Shanzil.jpg" className="mr-3 h-6 sm:h-9" alt="Company Logo" />
//                 <span className="self-center   whitespace-nowrap text-xl font-semibold dark:text-white italic">Shanzil Shop</span>
//               </NavbarBrand>
//               <div className="flex md:order-2">
//                 <Dropdown
//                   arrowIcon={false}
//                   inline
//                   label={
//                     <Avatar alt="User settings" img="https://flowbite.com/docs/images/people/profile-picture-5.jpg" rounded />
//                   }
//                 >
//                   <DropdownHeader>
//                     <span className="block text-sm">Bonnie Green</span>
//                     <span className="block truncate text-sm font-medium">name@flowbite.com</span>
//                   </DropdownHeader>
//                   <DropdownItem>Dashboard</DropdownItem>
//                   <DropdownItem>Settings</DropdownItem>
//                   <DropdownItem>Earnings</DropdownItem>
//                   <DropdownDivider />
//                   <DropdownItem>Sign out</DropdownItem>
//                 </Dropdown>
//                 <NavbarToggle />
//               </div>
//               <NavbarCollapse>
//                 <NavbarLink href="#" active>
//                   Home
//                 </NavbarLink>
//                 <NavbarLink href="#">About</NavbarLink>
//                 <NavbarLink href="#">Services</NavbarLink>
//                 <NavbarLink href="#">Pricing</NavbarLink>
//                 <NavbarLink href="#">Contact</NavbarLink>
//               </NavbarCollapse>
//             </Navbar>
//           </nav>
//         </div>

//         {/* NAVBAR HAS DONE */}

//         <div>
//           <motion.div
//             initial="hidden"
//             whileInView='visible'


//           // variants={slideUpVariants}
//           >
//             <img className=" min-w-full  h-auto object-cover" src='new2.jpg' alt='LOGO'></img>
//             <motion.div className='absolute md:top-1/2 sm:top-1/5 top-1/5  left-1/2 transform -translate-x-1/2 -translate-y-1 text-center'>
//               <motion.h1 variants={slideUpVeriants} className='sm:text-3xl text-2xl md:text-5xl w-200 font-bold text-white  '>Welcome to Shanzil Shop</motion.h1>
//               <motion.p variants={slideUpVeriants} className='text-lg text-white mt-4'>Discover the best products at unbeatable prices.</motion.p>
//               <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4'>Shop Now</button>
//               <button className='bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded mt-4 ml-4'>Login Here &rarr;</button>
//             </motion.div>
//           </motion.div>
//         </div>
//       </header>
//       <hr></hr>
//       <hr></hr>


//       <main>
//         <div>
//           <div className='main-content flex flex-col items-center justify-center py-8 px-4 md:px-8 lg:px-16 bg-amber-50'>
//             <h1 className='md:text-5xl text-4xl md:py-5 font-semibold font-serif   '>Welcome to Our Store &rarr;</h1>
//             <h2 className='text-3xl font-semibold my-6 text-center  '>Discover the Best Products at Unbeatable Prices</h2>
//             <p className='text-lg text-gray-700 text-center sm:w-2xl w-100  '>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc ut laoreet tincidunt, nunc nisl aliquam nunc, eget aliquam nisl nunc eget nunc. Sed euismod, nunc ut laoreet tincidunt, nunc nisl aliquam nunc, eget aliquam nisl nunc eget nunc.</p>
//           </div>

//           <div>

//           </div>
//         </div>

//         {/* card section */}

//         <div>
//           <div className='flex flex-wrap justify-center gap-4 py-8 px-4 md:px-8 lg:px-16 bg-amber-50 shadow-xl'>
//             <Card
//               className="max-w-sm"
//               imgAlt="Apple Watch Series 7 in colors pink, silver, and black"
//               imgSrc="c.png"
//             >
//               <a href="#">
//                 <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
//                   Apple Watch Series 7 GPS, Aluminium Case, Starlight Sport
//                 </h5>
//               </a>
//               <div className="mb-5 mt-2.5 flex items-center">
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <span className="ml-3 mr-2 rounded bg-cyan-100 px-2.5 py-0.5 text-xs font-semibold text-cyan-800 dark:bg-cyan-200 dark:text-cyan-800">
//                   5.0
//                 </span>
//               </div>
//               <div className="flex items-center justify-between">
//                 <span className="text-3xl font-bold text-gray-900 dark:text-white">$599</span>
//                 <a
//                   href="#"
//                   className="rounded-lg bg-cyan-700 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-cyan-800 focus:outline-none focus:ring-4 focus:ring-cyan-300 dark:bg-cyan-600 dark:hover:bg-cyan-700 dark:focus:ring-cyan-800"
//                 >
//                   Add to cart
//                 </a>
//               </div>
//             </Card>

//             <Card
//               className="max-w-sm"
//               imgAlt="Apple Watch Series 7 in colors pink, silver, and black"
//               imgSrc="b.png"
//             >
//               <a href="#">
//                 <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
//                   Apple Watch Series 7 GPS, Aluminium Case, Starlight Sport
//                 </h5>
//               </a>
//               <div className="mb-5 mt-2.5 flex items-center">
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <span className="ml-3 mr-2 rounded bg-cyan-100 px-2.5 py-0.5 text-xs font-semibold text-cyan-800 dark:bg-cyan-200 dark:text-cyan-800">
//                   5.0
//                 </span>
//               </div>
//               <div className="flex items-center justify-between">
//                 <span className="text-3xl font-bold text-gray-900 dark:text-white">$599</span>
//                 <a
//                   href="#"
//                   className="rounded-lg bg-cyan-700 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-cyan-800 focus:outline-none focus:ring-4 focus:ring-cyan-300 dark:bg-cyan-600 dark:hover:bg-cyan-700 dark:focus:ring-cyan-800"
//                 >
//                   Add to cart
//                 </a>
//               </div>
//             </Card>

//             <Card
//               className="max-w-sm"
//               imgAlt="Apple Watch Series 7 in colors pink, silver, and black"
//               imgSrc="a.png"
//             >
//               <a href="#">
//                 <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
//                   Apple Watch Series 7 GPS, Aluminium Case, Starlight Sport
//                 </h5>
//               </a>
//               <div className="mb-5 mt-2.5 flex items-center">
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <span className="ml-3 mr-2 rounded bg-cyan-100 px-2.5 py-0.5 text-xs font-semibold text-cyan-800 dark:bg-cyan-200 dark:text-cyan-800">
//                   5.0
//                 </span>
//               </div>
//               <div className="flex items-center justify-between">
//                 <span className="text-3xl font-bold text-gray-900 dark:text-white">$599</span>
//                 <a
//                   href="#"
//                   className="rounded-lg bg-cyan-700 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-cyan-800 focus:outline-none focus:ring-4 focus:ring-cyan-300 dark:bg-cyan-600 dark:hover:bg-cyan-700 dark:focus:ring-cyan-800"
//                 >
//                   Add to cart
//                 </a>
//               </div>
//             </Card>

//             <Card
//               className="max-w-sm"
//               imgAlt="Apple Watch Series 7 in colors pink, silver, and black"
//               imgSrc="b.png"
//             >
//               <a href="#">
//                 <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
//                   Apple Watch Series 7 GPS, Aluminium Case, Starlight Sport
//                 </h5>
//               </a>
//               <div className="mb-5 mt-2.5 flex items-center">
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <span className="ml-3 mr-2 rounded bg-cyan-100 px-2.5 py-0.5 text-xs font-semibold text-cyan-800 dark:bg-cyan-200 dark:text-cyan-800">
//                   5.0
//                 </span>
//               </div>
//               <div className="flex items-center justify-between">
//                 <span className="text-3xl font-bold text-gray-900 dark:text-white">$599</span>
//                 <a
//                   href="#"
//                   className="rounded-lg bg-cyan-700 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-cyan-800 focus:outline-none focus:ring-4 focus:ring-cyan-300 dark:bg-cyan-600 dark:hover:bg-cyan-700 dark:focus:ring-cyan-800"
//                 >
//                   Add to cart
//                 </a>
//               </div>
//             </Card>

//             <Card
//               className="max-w-sm"
//               imgAlt="Apple Watch Series 7 in colors pink, silver, and black"
//               imgSrc="a.png"
//             >
//               <a href="#">
//                 <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
//                   Apple Watch Series 7 GPS, Aluminium Case, Starlight Sport
//                 </h5>
//               </a>
//               <div className="mb-5 mt-2.5 flex items-center">
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <span className="ml-3 mr-2 rounded bg-cyan-100 px-2.5 py-0.5 text-xs font-semibold text-cyan-800 dark:bg-cyan-200 dark:text-cyan-800">
//                   5.0
//                 </span>
//               </div>
//               <div className="flex items-center justify-between">
//                 <span className="text-3xl font-bold text-gray-900 dark:text-white">$599</span>
//                 <a
//                   href="#"
//                   className="rounded-lg bg-cyan-700 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-cyan-800 focus:outline-none focus:ring-4 focus:ring-cyan-300 dark:bg-cyan-600 dark:hover:bg-cyan-700 dark:focus:ring-cyan-800"
//                 >
//                   Add to cart
//                 </a>
//               </div>
//             </Card>

//             <Card
//               className="max-w-sm"
//               imgAlt="Apple Watch Series 7 in colors pink, silver, and black"
//               imgSrc="c.png"
//             >
//               <a href="#">
//                 <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
//                   Apple Watch Series 7 GPS, Aluminium Case, Starlight Sport
//                 </h5>
//               </a>
//               <div className="mb-5 mt-2.5 flex items-center">
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <svg
//                   className="h-5 w-5 text-yellow-300"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//                 <span className="ml-3 mr-2 rounded bg-cyan-100 px-2.5 py-0.5 text-xs font-semibold text-cyan-800 dark:bg-cyan-200 dark:text-cyan-800">
//                   5.0
//                 </span>
//               </div>
//               <div className="flex items-center justify-between">
//                 <span className="text-3xl font-bold text-gray-900 dark:text-white">$599</span>
//                 <a
//                   href="#"
//                   className="rounded-lg bg-cyan-700 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-cyan-800 focus:outline-none focus:ring-4 focus:ring-cyan-300 dark:bg-cyan-600 dark:hover:bg-cyan-700 dark:focus:ring-cyan-800"
//                 >
//                   Add to cart
//                 </a>
//               </div>
//             </Card>

//           </div>
//         </div>

//         {/* feedback section */}

//         <div>
//           <div className='feedback-section h-screen py-10 '>

//             <h1 className='md:text-5xl font-bold font-serif flex flex-wrap justify-center items-center  '><IoMdStar />Happy Customers<IoMdStar /></h1>
//             <h2 className='text-3xl font-semibold my-6 text-center  '>What Our Customers Are Saying</h2>
//             <p className='text-lg text-gray-700 text-center sm:w-2xl justify-self-center  '>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc ut laoreet tincidunt, nunc nisl aliquam nunc, eget aliquam nisl nunc eget nunc. Sed euismod, nunc ut laoreet tincidunt, nunc nisl aliquam nunc, eget aliquam nisl nunc eget nunc.</p>

//             <div className='flex flex-wrap justify-evenly gap-4 py-8 px-4 md:px-8 lg:px-16  shadow-xl'>
//               <div className='Card md:w-124 bg-gray-800 md:h-70 p-2 px-5 hover:shadow-2xl hover:scale-105 transition duration-300 ease-in-out rounded-lg'>
//                 <a href='#'>
//                   <h1 className='text-white flex flex-row p-3'><Rating>
//                     <RatingStar />
//                     <RatingStar />
//                     <RatingStar />
//                     <RatingStar />
//                     <RatingStar filled={false} />
//                   </Rating>
//                     5.0
//                   </h1>
//                   <h2 className='text-white font-serif text-xl'>Great product! Highly recommend.</h2>
//                   {/* <h3 className='text-slate-100 font-serif text-lg'>John Doe  </h3> */}
//                   <p className='text-slate-100 text-base py-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate a placeat obcaecati delectus doloribus possimus dolores </p>
//                   <hr></hr>

//                   <div className='flex flex-row  justify-between items-center p-2'>
//                     <img src='girl.png' className='w-15  h-20 rounded-full' alt='logo'></img><h3 className='text-slate-100 font-serif text-lg'>John Doe &rarr; </h3>
//                   </div>


//                   {/* <h1 className="flex flex-row text-2xl text-white"><IoMdStar className='text-yellow-300' /> <IoMdStar  className='text-yellow-300' /> <IoMdStar  className='text-yellow-300' /> <IoMdStar  className='text-yellow-300' /> <IoMdStar />  <p className="text-white text-xl">5.0</p></h1>   */}
//                 </a>
//               </div>

//               <div className='Card md:w-124  bg-gray-800 md:h-70 md:p-2 px-5 hover:shadow-2xl hover:scale-105 transition duration-300 ease-in-out rounded-lg'>
//                 <a href='#'>
//                   <h1 className='text-white flex flex-row p-3'><Rating>
//                     <RatingStar />
//                     <RatingStar />
//                     <RatingStar />
//                     <RatingStar />
//                     <RatingStar filled={false} />
//                   </Rating>
//                     5.0
//                   </h1>
//                   <h2 className='text-white font-serif text-xl'>Great product! Highly recommend.</h2>
//                   {/* <h3 className='text-slate-100 font-serif text-lg'>John Doe  </h3> */}
//                   <p className='text-slate-100 text-base py-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate a placeat obcaecati delectus doloribus possimus dolores </p>
//                   <hr></hr>

//                   <div className='flex flex-row  justify-between items-center p-2'>
//                     <img src='girl2.png' className='w-15  h-20 rounded-full' alt='logo'></img><h3 className='text-slate-100 font-serif text-lg'>John Doe &rarr; </h3>
//                   </div>


//                   {/* <h1 className="flex flex-row text-2xl text-white"><IoMdStar className='text-yellow-300' /> <IoMdStar  className='text-yellow-300' /> <IoMdStar  className='text-yellow-300' /> <IoMdStar  className='text-yellow-300' /> <IoMdStar />  <p className="text-white text-xl">5.0</p></h1>   */}
//                 </a>
//               </div>

//             </div>


//           </div>
//         </div>


//       </main>


//       {/* <iframe width="100%" height="800" src="https://www.youtube.com/embed/0IG-3_R6TxQ" title="Sauvage Eau Forte - TVC Complementary" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen controls='controls loop'></iframe> */}
//       {/* <video class="jI_JN7" data-test-id="duplo-hls-video" elementtiming="closeup-video-main-MainPinImage" playsinline="" poster="https://i.pinimg.com/736x/d0/3d/35/d03d3560c3935a0bab4937f4366bff39.jpg" preload="auto" src="blob:https://in.pinterest.com/94658603-18c5-431f-b231-0841441e7da6" style="object-fit: contain;"><track kind="captions"></video> */}

//       {/* footer start */}


//       <footer className="">


//         <div className='flex  flex-col justify-center items-center'>
//           <h1 className='text-5xl font-bold font-serif py-5 text-center '>
//             Contact Us &rarr;
//           </h1>
//           <h2 className=' text-base   max-w-150  text-center '>
//             Lorem ipsum  amet quo voluptatum delectus! Eum id libero asperiores, delectus, recusandae vero molestiae, voluptas maxime explicabo minima possimus?
//           </h2>
//         </div>

//         <form onSubmit={handleSubmit(onSubmit)}>

//           <div className='flex flex-col justify-center items-center'>
//             <input className='' type='text' placeholder='Firstname'
//               {...register('firstname', { required: "Enter your name please", minLength: { value: 5, message: 'Not Found ' }, maxLength: { value: 20, message: 'wrong information' } })}
//             ></input>{errors.firstname && <p className='text-red-400 '>{errors.firstname.message}</p>}
//             <input
//               {...register('lastname', { required: "Enter your name please", minLength: { value: 5, message: 'Not Found ' }, maxLength: { value: 20, message: 'wrong information' } })}

//               className="m-2" type='text' placeholder='Lastname'></input>{errors.lastname && <p className='text-red-400 '>{errors.lastname.message}</p>}
//             <input className="m-2" type='email' placeholder='enter your email'></input>
//             <textarea className='h-40 rounded-2xl    border min-w-100 p-2' placeholder='please give me your exprience & feedback  '  ></textarea>
//             <button className='border m-3 px-4 ' onClick={handleSubmit(onSubmit)}>submit</button>
//           </div>

//         </form>

//         <div className="container mx-auto">
//           <p className=" bg-gray-800 text-white p-4 text-center">© 2023 Your Company. All rights reserved.</p>
//         </div>
//       </footer>
//       {/* footer end */}
//     </>
//   )
// }

// export default LandingPage








import React from "react";
import { motion, scale } from "framer-motion";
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
import { IoMdStar } from "react-icons/io";
import { useForm } from "react-hook-form";

import { slideUpVeriants } from "./animation";
import { Link } from "react-router";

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
    image: "e.jpg",
    name: "Apple Watch Series 7 GPS, Premium Edition",
    price: "$599",
  },
  {
    image: "f.jpg",
    name: "Apple Watch Series 7 GPS, Classic Edition",
    price: "$599",
  },
  {
    image: "g.jpg",
    name: "Apple Watch Series 7 GPS, Modern Edition",
    price: "$599",
  },
];

const reviews = [
  {
    image: "girl.png",
    name: "John Doe",
    text: "Great product! Highly recommend.",
  },
  {
    image: "girl2.png",
    name: "Sarah Smith",
    text: "Amazing quality and excellent shopping experience.",
  },
];

const user = [
  {
    img: "https://flowbite.com/docs/images/people/profile-picture-5.jpg",
    name: "John Doe",
    email: 'john.doe@example.com',
    text: "Great product! Highly recommend.",
  },

  {
    img: "https://flowbite.com/docs/images/people/profile-picture-5.jpg",
    name: "John Doe",
    email: 'john.doe@example.com',
    text: "Great product! Highly recommend.",
  }

]


const idcard = [
   {
    img: "https://flowbite.com/docs/images/people/profile-picture-5.jpg",
    name: "John Doe",
    email: 'john.doe@example.com',
    text: "Great product! Highly recommend.",
  },
   {
    img: "https://flowbite.com/docs/images/people/profile-picture-5.jpg",
    name: "John Doe",
    email: 'john.doe@example.com',
    text: "Great product! Highly recommend.",
  },

   {
    img: "https://flowbite.com/docs/images/people/profile-picture-5.jpg",
    name: "John Doe",
    email: 'john.doe@example.com',
    text: "Great product! Highly recommend.",
  },
   {
    img: "https://flowbite.com/docs/images/people/profile-picture-5.jpg",
    name: "John Doe",
    email: 'john.doe@example.com',
    text: "Great product! Highly recommend.",
  }
]

const LandingPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    alert("Thank you for your feedback!");
    reset();
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-gray-900">

      {/* ================= NAVBAR ================= */}
      <header>
        <nav className="fixed left-1/2 top-4 z-50 w-[94%] -translate-x-1/2 rounded-2xl border border-gray-200 bg-white/90 shadow-lg backdrop-blur-md md:top-6 md:w-[90%]">
          <Navbar fluid rounded className="rounded-2xl bg-transparent px-3 py-3">

            <NavbarBrand href="#">
              <img
                src="/Shanzil.jpg"
                className="mr-2 h-8 w-8 rounded-full object-cover sm:h-10 sm:w-10"
                alt="Shanzil Shop Logo"
              />

              <span className="self-center whitespace-nowrap text-lg font-bold italic sm:text-xl">
                Shanzil Shop
              </span>
            </NavbarBrand>

            <div className="flex items-center gap-2 md:order-2">
              <Dropdown
                arrowIcon={false}
                inline
                label={
                  <Avatar
                    alt="User settings"
                    img="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                    rounded
                  />
                }
              >
                <DropdownHeader>
                  <span className="block text-sm">Bonnie Green</span>
                  <span className="block truncate text-sm font-medium">
                    name@flowbite.com
                  </span>
                </DropdownHeader>

                <DropdownItem>Dashboard</DropdownItem>
                <DropdownItem>Settings</DropdownItem>
                <DropdownItem>Earnings</DropdownItem>
                <DropdownDivider />
                <DropdownItem>Sign out</DropdownItem>
              </Dropdown>

              <NavbarToggle />
            </div>

            <NavbarCollapse>
              <NavbarLink href="#home" active>
                Home
              </NavbarLink>

              <NavbarLink href="#about">
                About
              </NavbarLink>

              <NavbarLink href="shop">
                Products
              </NavbarLink>

              <NavbarLink href="#reviews">
                Reviews
              </NavbarLink>

              <NavbarLink href="#contact">
                Contact
              </NavbarLink>
            </NavbarCollapse>
          </Navbar>
        </nav>
      </header>

      {/* ================= HERO ================= */}
      <section id="home" className="relative min-h-[600px] sm:min-h-[650px] md:min-h-[750px]">

        <img
          src="/new2.jpg"
          alt="Shanzil Shop"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/45"></div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-10 flex min-h-[600px] items-center justify-center px-5 text-center sm:min-h-[650px] md:min-h-[750px]"
        >
          <div className="max-w-4xl">

            <motion.h1
              variants={slideUpVeriants}
              className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-6xl lg:text-7xl"
            >
              Welcome to Shanzil Shop
            </motion.h1>

            <motion.p
              variants={slideUpVeriants}
              className="mx-auto mt-5 max-w-2xl text-base text-gray-100 sm:text-lg md:text-xl"
            >
              Discover the best products at unbeatable prices.
            </motion.p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to='shop'><a
                href="#products"
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Shop Now
              </a></Link>

              <Link to="login" > <a
                href="#contact"
                className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
              >
                Login Here →
              </a> </Link>
            </div>

          </div>
        </motion.div>
      </section>

      {/* ================= ABOUT ================= */}
      <main>
        <section
          id="about"
          className="bg-amber-50 px-5 py-14 sm:px-8 md:px-12 lg:px-20"
        >
          <div className="mx-auto max-w-4xl text-center">

            <h2 className="text-3xl font-bold font-serif sm:text-4xl md:text-5xl">
              Welcome to Our Store →
            </h2>

            <h3 className="mt-5 text-xl font-semibold sm:text-2xl md:text-3xl">
              Discover the Best Products at Unbeatable Prices
            </h3>

            <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-gray-700 sm:text-lg">
              We bring you quality products at competitive prices. Explore
              our collection and discover products that combine style,
              quality and value.
            </p>

          </div>
        </section>

        {/* ================= PRODUCTS ================= */}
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
            <Link to='about'>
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
              </div></Link>

          </div>
        </section>

        {/* ================= REVIEWS ================= */}
        <section
          id="reviews"
          className="bg-white px-5 py-16 sm:px-8 md:px-12 lg:px-20"
        >
          <div className="mx-auto max-w-7xl">

            <div className="text-center">

              <h2 className="flex flex-wrap items-center justify-center gap-2 text-3xl font-bold font-serif sm:text-4xl md:text-5xl">
                <IoMdStar className="text-yellow-400" />
                Happy Customers
                <IoMdStar className="text-yellow-400" />
              </h2>

              <h3 className="mt-5 text-xl font-semibold sm:text-2xl md:text-3xl">
                What Our Customers Are Saying
              </h3>

              <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg">
                See what our customers have to say about their shopping
                experience with us.
              </p>

            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">

              {reviews.map((review, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className="rounded-xl bg-gray-800 p-5 shadow-xl sm:p-7"
                >

                  <div className="flex flex-wrap items-center gap-3">
                    <Rating>
                      <RatingStar />
                      <RatingStar />
                      <RatingStar />
                      <RatingStar />
                      <RatingStar filled={false} />
                    </Rating>

                    <span className="font-semibold text-white">
                      5.0
                    </span>
                  </div>

                  <h4 className="mt-5 text-xl font-semibold text-white">
                    {review.text}
                  </h4>

                  <p className="mt-3 leading-7 text-gray-300">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Voluptate a placeat obcaecati delectus doloribus possimus
                    dolores.
                  </p>

                  <hr className="my-5 border-gray-600" />

                  <div className="flex items-center gap-4">

                    <img
                      src={`/${review.image}`}
                      className="h-14 w-14 rounded-full object-cover"
                      alt={review.name}
                    />

                    <h5 className="font-serif text-lg text-white">
                      {review.name} →
                    </h5>

                  </div>

                </motion.div>
              ))}

            </div>

          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section
          id="contact"
          className="bg-amber-50 px-5 py-16 sm:px-8 md:px-12 lg:px-20"
        >
          <div className="mx-auto max-w-2xl">

            <div className="text-center">

              <h2 className="text-3xl font-bold font-serif sm:text-4xl md:text-5xl">
                Contact Us →
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-gray-600">
                Have feedback or questions? Send us a message and we will get
                back to you.
              </p>

            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-10 rounded-2xl bg-white p-5 shadow-xl sm:p-8"
            >

              {/* First Name */}
              <div className="mb-5">

                <label className="mb-2 block font-medium text-gray-700">
                  First Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your first name"
                  {...register("firstname", {
                    required: "Enter your first name",
                    minLength: {
                      value: 3,
                      message: "Name must contain at least 3 characters",
                    },
                    maxLength: {
                      value: 20,
                      message: "Name cannot exceed 20 characters",
                    },
                  })}
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />

                {errors.firstname && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.firstname.message}
                  </p>
                )}

              </div>

              {/* Last Name */}
              <div className="mb-5">

                <label className="mb-2 block font-medium text-gray-700">
                  Last Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your last name"
                  {...register("lastname", {
                    required: "Enter your last name",
                    minLength: {
                      value: 3,
                      message: "Name must contain at least 3 characters",
                    },
                    maxLength: {
                      value: 20,
                      message: "Name cannot exceed 20 characters",
                    },
                  })}
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />

                {errors.lastname && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.lastname.message}
                  </p>
                )}

              </div>

              {/* Email */}
              <div className="mb-5">

                <label className="mb-2 block font-medium text-gray-700">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  {...register("email", {
                    required: "Enter your email",
                  })}
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />

                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.email.message}
                  </p>
                )}

              </div>

              {/* Feedback */}
              <div className="mb-5">

                <label className="mb-2 block font-medium text-gray-700">
                  Feedback
                </label>

                <textarea
                  rows="6"
                  placeholder="Please give us your experience & feedback"
                  {...register("feedback", {
                    required: "Please enter your feedback",
                    minLength: {
                      value: 10,
                      message: "Feedback should contain at least 10 characters",
                    },
                  })}
                  className="w-full resize-none rounded-lg border border-gray-300 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />

                {errors.feedback && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.feedback.message}
                  </p>
                )}

              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
              >
                Submit Feedback
              </button>

            </form>

          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-900 text-white">

        <div className="mx-auto max-w-7xl px-5 py-8 text-center sm:px-8">

          <h2 className="text-2xl font-bold sm:text-3xl">
            Shanzil Shop
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-400">
            Quality products, great prices and a better shopping experience.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-5 text-sm text-gray-300">
            <a href="#home" className="hover:text-white">
              Home
            </a>

            <a href="#about" className="hover:text-white">
              About
            </a>

            <a href="#products" className="hover:text-white">
              Products
            </a>

            <a href="#reviews" className="hover:text-white">
              Reviews
            </a>

            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </div>

          <hr className="my-6 border-gray-700" />

          <p className="text-sm text-gray-400">
            © 2026 Shanzil Shop. All rights reserved.
          </p>

        </div>

      </footer>


      
 
 </div>


  );
};

export default LandingPage;
