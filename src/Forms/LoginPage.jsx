// import React from 'react'
// import { useForm } from "react-hook-form";



// const LoginPage = () => {



//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     reset,
//   } = useForm();

//   const onSubmit = (data) => {
//     console.log(data);
//     alert("Thank you for your feedback!");
//     reset();
//   };


//     return (

//         <>

//             <div>
//                 <div>
//                     <div>
//                         <form onSubmit={handleSubmit(onSubmit)}>

//                             <input  placeholder='FName' {...register('FirstName',{required:'Please enter your Fname',minLength:{value:3 , message:''}, maxLength:{value:20 , message:'' }})} type="text" />{errors.FirstName&&<p className=''>{errors.FirstName.message}</p>}
//                             <input  placeholder='LName' {...register('LastName',{required:'Please enter your Lname',minLength:{value:3 , message:''}, maxLength:{value:20 , message:'' }})} type="text" /> {errors.LastName&&<p className=''>{errors.LastName.message}</p>}
//                             <input  placeholder='PhoneNO' {...register('PhoneNO',{required:'Please enter your PhoneNO', maxLength:{value:10 , message:'Wrong NO...' }})} type='number' /> {errors.PhoneNO&&<p className=''>{errors.FirstName.message}</p>}
//                             <input  placeholder='Email' {...register('email',{required:'Please enter your email'})} type="email" /> {errors.email&&<p className=''>{errors.email.message}</p>}
//                             <input  placeholder='Password' {...register('password',{required:'Please enter your Password',minLength:{value:5 , message:''}, maxLength:{value:20 , message:'' }})} type='password' /> {errors.password&&<p className=''>{errors.password.message}</p>}
//                             <button onClick={handleSubmit(onSubmit)} type='submit' ></button>

//                         </form>
//                     </div>
//                 </div>
//             </div>
//             <p className=' text-9xl font-serif font-bold'>form</p>

//         </>

//     )
// }

// export default LoginPage




// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import { Navigate, useNavigate } from "react-router";
// import axios from 'axios';



// const LoginPage = () => {
//     const [loading,setLoading] = useState(false);
//     const navigate = useNavigate()
// const URL = `http://localhost:5173/`

//     const {
//         register,
//         handleSubmit,
//         formState: { errors },isSubmitting,
//         reset,
//     } = useForm();

//     const onSubmit = (data) => {
//         setLoading(true)
//         axios.post(URL , data)
//         .then(()=>{
//             setLoading(false)
//             navigate('/')
//         })
//         .catch((errors)=>{
//              console.log(errors);
//         alert("Thank you for your feedback!");
//         reset();
//         })
//         console.log(data);
//         alert("Thank you for your feedback!");
//         reset();
//     };

//     return (
//         <>
//             <div>
//                 <div>

//                     <h1 className="text-5xl font-serif my-4 text-center">
//                         Login Form &rarr;
//                     </h1>

//                     <div>
//                         <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col   max-w-fit  justify-self-center p-5 shadow-2xl rounded-2xl ">


// <div className="flex    "> 
//                             {/* First Name */}

                            
// <div className="flex flex-col"> 
//                             <label>
//                                 Full name : 


//                                 <input
//                                     placeholder="FName"
//                                     type="text"
//                                     {...register("FirstName", {
//                                         required: "Please enter your First Name",
//                                         minLength: {
//                                             value: 3,
//                                             message: "First Name must be at least 3 characters",
//                                         },
//                                         maxLength: {
//                                             value: 20,
//                                             message: "First Name cannot exceed 20 characters",
//                                         },
//                                     })}
//                                 />
//                             </label>
//                             {errors.FirstName && (
//                                 <p className="text-red-200 py-2">{errors.FirstName.message}</p>
//                             )}

//                             {/* Last Name */}
//                             <label>
//                                 Last name : 


//                                 <input
//                                     placeholder="LName"
//                                     type="text"
//                                     {...register("LastName", {
//                                         required: "Please enter your Last Name",
//                                         minLength: {
//                                             value: 3,
//                                             message: "Last Name must be at least 3 characters",
//                                         },
//                                         maxLength: {
//                                             value: 20,
//                                             message: "Last Name cannot exceed 20 characters",
//                                         },
//                                     })}
//                                 />
//                             </label>
//                             {errors.LastName && (
//                                 <p className="text-red-200 py-2">{errors.LastName.message}</p>
//                             )}

//                             {/* Phone Number */}

//                             <label>
//                                 Phone No : 


//                                 <input
//                                     placeholder="Phone No"
//                                     type="tel"
//                                     {...register("PhoneNO", {
//                                         required: "Please enter your Phone Number",
//                                         pattern: {
//                                             value: /^[0-9]{10}$/,
//                                             message: "Phone number must be exactly 10 digits",
//                                         },
//                                     })}
//                                 /></label>
//                             {errors.PhoneNO && (
//                                 <p className="text-red-200 py-2">{errors.PhoneNO.message}</p>
//                             )}

//                             {/* Email */}
//                             <label>
//                                 Email : 


//                                 <input
//                                     placeholder="Email"
//                                     type="email"
//                                     {...register("email", {
//                                         required: "Please enter your Email",
//                                     })}
//                                 /></label>
//                             {errors.email && (
//                                 <p className="text-red-200 py-2">{errors.email.message}</p>
//                             )}

//                             {/* Password */}
//                             <label>
//                                 Password :   


//                                 <input
//                                     placeholder="Password"
//                                     type="password"
//                                     {...register("password", {
//                                         required: "Please enter your Password",
//                                         minLength: {
//                                             value: 5,
//                                             message: "Password must be at least 5 characters",
//                                         },
//                                         maxLength: {
//                                             value: 20,
//                                             message: "Password cannot exceed 20 characters",
//                                         },
//                                     })}
//                                 /></label>
//                             {errors.password && (
//                                 <p className="text-red-200 py-2">{errors.password.message}</p>
//                             )}

//                             </div>

//                             <img width={200} src="girl.png" alt=""></img>

//                             </div>

//                             <button className="my-2 p-2 w-100 rounded-2xl text-amber-50 bg-conic-180 from-indigo-600 via-indigo-50 to-indigo-600 hover:bg-sky-700 " disabled={isSubmitting} onClick={handleSubmit(onSubmit)} type="submit">

//                                {isSubmitting ? 'Logging in...' : 'LOGIN'}
//                             </button>

//                         </form>
//                     </div>
//                 </div>
//             </div>
//      {loading && <p>loading....</p>}

//         </>
//     );
// };

// export default LoginPage;




import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import axios from "axios";

const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Change this to your actual backend API
  const URL = "http://localhost:5173/";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      

      console.log("Form Data:", data);

      await axios.post(URL, data);

      alert("Login successful!");

      reset();

      navigate("/");
    } catch (error) {
      console.error("Login Error:", error);

      alert("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // const {register,handleSubmit , Formstata:{error , issubmitting}reset} = useForm();


  // const OnSubmit = async (data) => {
  //   try{

  //     setLoading(true)
  //     console.log('from fata :', data)

  //     await axios.post(URL , data)

  //     reset()

  //     setLoading(false)

  //     navigate('/')

  //     alert('Login Successfull')
      
  //   }catch(error){
  //       console.log(error)
        
  //   }finally{
  //     setLoading(false)
  //   }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-100 px-4 py-10 sm:px-6 lg:px-8">

      {/* ================= HEADING ================= */}

      <div className="mx-auto mb-8 max-w-6xl text-center">
  <div className=" flex justify-between"> 

            <img
                src="/Shanzil.jpg"
                className="mr-2 h-8 w-8 rounded-full object-cover sm:h-10 sm:w-10"
                alt="Shanzil Shop Logo"
              />

        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
          Welcome
        </p>
        <a  className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-amber-600" href="/">Back to Home &rarr;</a></div>

        <h1 className="font-serif text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl">
          Login Form →
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-sm text-gray-500 sm:text-base">
          Enter your details below to access your account.
        </p>

      </div>

      {/* ================= MAIN CARD ================= */}

      <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col md:flex-row"
        >

          {/* ================= FORM SECTION ================= */}

          <div className="w-full p-5 sm:p-8 md:w-3/5 lg:p-10">

            <div className="mb-7">

              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                Welcome Back!
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Please enter your information to continue.
              </p>

            </div>

            {/* ================= FIRST NAME ================= */}

            <div className="mb-5">

              <label
                htmlFor="FirstName"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                First Name
              </label>

              <input
                id="FirstName"
                type="text"
                placeholder="Enter your first name"
                {...register("FirstName", {
                  required: "Please enter your First Name",
                  minLength: {
                    value: 3,
                    message: "First Name must be at least 3 characters",
                  },
                  maxLength: {
                    value: 20,
                    message: "First Name cannot exceed 20 characters",
                  },
                })}
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
                  errors.FirstName
                    ? "border-red-400 focus:ring-2 focus:ring-red-100"
                    : "border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                }`}
              />

              {errors.FirstName && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.FirstName.message}
                </p>
              )}

            </div>

            {/* ================= LAST NAME ================= */}

            <div className="mb-5">

              <label
                htmlFor="LastName"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Last Name
              </label>

              <input
                id="LastName"
                type="text"
                placeholder="Enter your last name"
                {...register("LastName", {
                  required: "Please enter your Last Name",
                  minLength: {
                    value: 3,
                    message: "Last Name must be at least 3 characters",
                  },
                  maxLength: {
                    value: 20,
                    message: "Last Name cannot exceed 20 characters",
                  },
                })}
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
                  errors.LastName
                    ? "border-red-400 focus:ring-2 focus:ring-red-100"
                    : "border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                }`}
              />

              {errors.LastName && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.LastName.message}
                </p>
              )}

            </div>

            {/* ================= PHONE ================= */}

            <div className="mb-5">

              <label
                htmlFor="PhoneNO"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Phone Number
              </label>

              <input
                id="PhoneNO"
                type="tel"
                inputMode="numeric"
                placeholder="Enter 10 digit phone number"
                {...register("PhoneNO", {
                  required: "Please enter your Phone Number",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Phone number must be exactly 10 digits",
                  },
                })}
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
                  errors.PhoneNO
                    ? "border-red-400 focus:ring-2 focus:ring-red-100"
                    : "border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                }`}
              />

              {errors.PhoneNO && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.PhoneNO.message}
                </p>
              )}

            </div>

            {/* ================= EMAIL ================= */}

            <div className="mb-5">

              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                placeholder="example@gmail.com"
                {...register("email", {
                  required: "Please enter your Email",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address",
                  },
                })}
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
                  errors.email
                    ? "border-red-400 focus:ring-2 focus:ring-red-100"
                    : "border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                }`}
              />

              {errors.email && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.email.message}
                </p>
              )}

            </div>

            {/* ================= PASSWORD ================= */}

            <div className="mb-6">

              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                {...register("password", {
                  required: "Please enter your Password",
                  minLength: {
                    value: 5,
                    message: "Password must be at least 5 characters",
                  },
                  maxLength: {
                    value: 20,
                    message: "Password cannot exceed 20 characters",
                  },
                })}
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
                  errors.password
                    ? "border-red-400 focus:ring-2 focus:ring-red-100"
                    : "border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                }`}
              />

              {errors.password && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.password.message}
                </p>
              )}

            </div>

            {/* ================= OPTIONS ================= */}

            <div className="mb-6 flex items-center justify-between text-sm">

              <label className="flex cursor-pointer items-center gap-2 text-gray-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />

                Remember me
              </label>

              <button
                type="button"
                className="font-semibold text-indigo-600 hover:text-indigo-800"
                onClick={() => navigate("/b")}
              >
                Forgot Password?
              </button> 

            </div>

            {/* ================= LOGIN BUTTON ================= */}

            <button
              type="submit"
              disabled={isSubmitting || loading}
              className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3.5 font-bold text-white shadow-lg transition duration-300 hover:from-indigo-700 hover:to-purple-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading || isSubmitting ? "Logging in..." : "LOGIN"}
            </button>

            {/* ================= REGISTER ================= */}

            <p className="mt-6 text-center text-sm text-gray-500">

              Don't have an account?{" "}

              <button
                type="button"
                onClick={() => navigate("/about")}
                className="font-semibold text-indigo-600 hover:text-indigo-800"
              >
                Create Account
              </button>

            </p>

          </div>

          {/* ================= IMAGE SECTION ================= */}

          <div className="relative flex min-h-[300px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 p-6 md:min-h-full md:w-2/5">

            {/* Decorative circles */}

            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10" />

            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-white/10" />

            <div className="relative z-10 text-center">

              <img
                src="/girl.png"
                alt="Login"
                className="mx-auto w-52 object-contain drop-shadow-2xl transition duration-500 hover:scale-105 sm:w-60 md:w-64"
              />

              <h3 className="mt-4 text-2xl font-bold text-white">
                Good to see you!
              </h3>

              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-white/80">
                Login to continue your journey with us.
              </p>

            </div>

          </div>

        </form>

      </div>

      {/* Loading */}

      {loading && (
        <div className="mt-5 text-center">

          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-indigo-600 shadow">

            <span className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />

            Logging in...

          </div>

        </div>
      )}

    </div>
  );
};

export default LoginPage;