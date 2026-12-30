import React from "react";
import { useForm } from "react-hook-form";
import {  useNavigate } from "react-router";

const ReserveForm = () => {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    navigate('/')
    alert("Thank you for your registration!");
    reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-100 px-4 py-10 sm:px-6 lg:px-8">

      {/* Heading */}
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
        <a  className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-amber-600" href="/login">login &rarr;</a></div>

        <h1 className="font-serif text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl">
          Registration Form
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-sm text-gray-500 sm:text-base">
          Create your account by filling out the form below.
        </p>
      </div>

      {/* Main Card */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mx-auto flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl md:flex-row"
      >

        {/* ================= FORM SIDE ================= */}
        <div className="w-full p-5 sm:p-8 md:w-3/5 lg:p-10">

          <div className="mb-7">
            <h2 className="text-2xl font-bold text-gray-900">
              Create Account
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Please enter your details below.
            </p>
          </div>

          {/* First & Last Name */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {/* First Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                First Name
              </label>

              <input
                type="text"
                placeholder="Enter first name"
                {...register("Fname", {
                  required: "First name is required",
                  minLength: {
                    value: 3,
                    message: "At least 3 characters",
                  },
                  maxLength: {
                    value: 20,
                    message: "Maximum 20 characters",
                  },
                })}
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition
                  ${
                    errors.Fname
                      ? "border-red-400 focus:ring-2 focus:ring-red-100"
                      : "border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  }`}
              />

              {errors.Fname && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.Fname.message}
                </p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Last Name
              </label>

              <input
                type="text"
                placeholder="Enter last name"
                {...register("Lname", {
                  required: "Last name is required",
                  minLength: {
                    value: 3,
                    message: "At least 3 characters",
                  },
                  maxLength: {
                    value: 20,
                    message: "Maximum 20 characters",
                  },
                })}
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition
                  ${
                    errors.Lname
                      ? "border-red-400 focus:ring-2 focus:ring-red-100"
                      : "border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  }`}
              />

              {errors.Lname && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.Lname.message}
                </p>
              )}
            </div>
          </div>

          {/* Phone */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Phone Number
            </label>

            <input
              type="tel"
              inputMode="numeric"
              placeholder="Enter 10 digit phone number"
              {...register("PhoneNo", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Phone number must be exactly 10 digits",
                },
              })}
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition
                ${
                  errors.PhoneNo
                    ? "border-red-400 focus:ring-2 focus:ring-red-100"
                    : "border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                }`}
            />

            {errors.PhoneNo && (
              <p className="mt-1 text-xs text-red-500">
                {errors.PhoneNo.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              placeholder="example@gmail.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition
                ${
                  errors.email
                    ? "border-red-400 focus:ring-2 focus:ring-red-100"
                    : "border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                }`}
            />

            {errors.email && (
              <p className="mt-1 text-xs text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              {...register("Password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
                maxLength: {
                  value: 20,
                  message: "Maximum 20 characters",
                },
              })}
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition
                ${
                  errors.Password
                    ? "border-red-400 focus:ring-2 focus:ring-red-100"
                    : "border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                }`}
            />

            {errors.Password && (
              <p className="mt-1 text-xs text-red-500">
                {errors.Password.message}
              </p>
            )}
          </div>

          {/* Checkbox */}
          <div className="mt-6">

            <p className="mb-3 text-sm font-semibold text-gray-700">
              Select User
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-3 transition hover:border-amber-400 hover:bg-amber-50">
                <input
                  type="checkbox"
                  value="Adnan"
                  {...register("users", {
                    required: "Please select at least one user",
                  })}
                  className="h-4 w-4 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                />

                <span className="text-sm font-medium text-gray-700">
                  Adnan
                </span>
              </label>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-3 transition hover:border-amber-400 hover:bg-amber-50">
                <input
                  type="checkbox"
                  value="Rehan"
                  {...register("users")}
                  className="h-4 w-4 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                />

                <span className="text-sm font-medium text-gray-700">
                  Rehan
                </span>
              </label>

            </div>

            {errors.users && (
              <p className="mt-1 text-xs text-red-500">
                {errors.users.message}
              </p>
            )}

          </div>

          {/* Submit */}
          <button
            type="submit"
            className="mt-7 w-full rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition duration-300 hover:from-amber-600 hover:to-orange-600 hover:shadow-xl active:scale-[0.98]"
          >
            Create Account
          </button>

        </div>

        {/* ================= IMAGE SIDE ================= */}
        <div className="relative flex min-h-[280px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-amber-400 to-orange-500 p-6 md:min-h-full md:w-2/5">

          {/* Decorative circles */}
          <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-white/10" />

          <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-white/10" />

          <div className="relative z-10 text-center">

            <img
              src="/c.png"
              alt="Registration"
              className="mx-auto w-52 object-contain drop-shadow-2xl transition duration-500 hover:scale-105 sm:w-60 md:w-64"
            />

            <h3 className="mt-4 text-2xl font-bold text-white">
              Welcome!
            </h3>

            <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-white/90">
              Join us today and enjoy a simple and amazing experience.
            </p>

          </div>

        </div>

      </form>

      {/* Bottom text */}
      <p className="mt-6 text-center text-xs text-gray-500">
        By registering, you agree to our terms and conditions.
      </p>

    </div>
  );
};

export default ReserveForm;

// import React from 'react'

// // import { PhotoIcon, UserCircleIcon } from '@heroicons/react/24/solid'
// // import { ChevronDownIcon } from '@heroicons/react/16/solid'

// const reserveForm = () => {
//   return (
//      <><form>
//   <div class= "space-y-12">
//     <div class="border-b border-white/10 pb-12">
//       <h2 class="text-base/7 font-semibold text-white">Profile</h2>
//       <p class="mt-1 text-sm/6 text-gray-400">This information will be displayed publicly so be careful what you share.</p>

//       <div class="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
//         <div class="sm:col-span-4">
//           <label for="username" class="block text-sm/6 font-medium text-white">Username</label>
//           <div class="mt-2">
//             <div class="flex items-center rounded-md bg-white/5 pl-3 outline-1 -outline-offset-1 outline-white/10 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-500">
//               <div class="shrink-0 text-base text-gray-400 select-none sm:text-sm/6">workcation.com/</div>
//               <input id="username" type="text" name="username" placeholder="janesmith" class="block min-w-0 grow bg-transparent py-1.5 pr-3 pl-1 text-base text-white placeholder:text-gray-500 focus:outline-none sm:text-sm/6" />
//             </div>
//           </div>
//         </div>

//         <div class="col-span-full">
//           <label for="about" class="block text-sm/6 font-medium text-white">About</label>
//           <div class="mt-2">
//             <textarea id="about" name="about" rows="3" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"></textarea>
//           </div>
//           <p class="mt-3 text-sm/6 text-gray-400">Write a few sentences about yourself.</p>
//         </div>

//         <div class="col-span-full">
//           <label for="photo" class="block text-sm/6 font-medium text-white">Photo</label>
//           <div class="mt-2 flex items-center gap-x-3">
//             <svg viewBox="0 0 24 24" fill="currentColor" data-slot="icon" aria-hidden="true" class="size-12 text-gray-500">
//               <path d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" clip-rule="evenodd" fill-rule="evenodd" />
//             </svg>
//             <button type="button" class="rounded-md bg-white/10 px-3 py-2 text-sm font-semibold text-white inset-ring inset-ring-white/5 hover:bg-white/20">Change</button>
//           </div>
//         </div>

//         <div class="col-span-full">
//           <label for="cover-photo" class="block text-sm/6 font-medium text-white">Cover photo</label>
//           <div class="mt-2 flex justify-center rounded-lg border border-dashed border-white/25 px-6 py-10">
//             <div class="text-center">
//               <svg viewBox="0 0 24 24" fill="currentColor" data-slot="icon" aria-hidden="true" class="mx-auto size-12 text-gray-600">
//                 <path d="M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 0 0 0-2.12 0l-.88.879.97.97a.75.75 0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z" clip-rule="evenodd" fill-rule="evenodd" />
//               </svg>
//               <div class="mt-4 flex text-sm/6 text-gray-400">
//                 <label for="file-upload" class="relative cursor-pointer rounded-md bg-transparent font-semibold text-indigo-400 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-indigo-500 hover:text-indigo-300">
//                   <span>Upload a file</span>
//                   <input id="file-upload" type="file" name="file-upload" class="sr-only" />
//                 </label>
//                 <p class="pl-1">or drag and drop</p>
//               </div>
//               <p class="text-xs/5 text-gray-400">PNG, JPG, GIF up to 10MB</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>

//     <div class="border-b border-white/10 pb-12">
//       <h2 class="text-base/7 font-semibold text-white">Personal Information</h2>
//       <p class="mt-1 text-sm/6 text-gray-400">Use a permanent address where you can receive mail.</p>

//       <div class="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
//         <div class="sm:col-span-3">
//           <label for="first-name" class="block text-sm/6 font-medium text-white">First name</label>
//           <div class="mt-2">
//             <input id="first-name" type="text" name="first-name" autocomplete="given-name" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
//           </div>
//         </div>

//         <div class="sm:col-span-3">
//           <label for="last-name" class="block text-sm/6 font-medium text-white">Last name</label>
//           <div class="mt-2">
//             <input id="last-name" type="text" name="last-name" autocomplete="family-name" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
//           </div>
//         </div>

//         <div class="sm:col-span-4">
//           <label for="email" class="block text-sm/6 font-medium text-white">Email address</label>
//           <div class="mt-2">
//             <input id="email" type="email" name="email" autocomplete="email" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
//           </div>
//         </div>

//         <div class="sm:col-span-3">
//           <label for="country" class="block text-sm/6 font-medium text-white">Country</label>
//           <div class="mt-2 grid grid-cols-1">
//             <select id="country" name="country" autocomplete="country-name" class="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white/5 py-1.5 pr-8 pl-3 text-base text-white outline-1 -outline-offset-1 outline-white/10 *:bg-gray-800 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6">
//               <option>United States</option>
//               <option>Canada</option>
//               <option>Mexico</option>
//             </select>
//             <svg viewBox="0 0 16 16" fill="currentColor" data-slot="icon" aria-hidden="true" class="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-400 sm:size-4">
//               <path d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" fill-rule="evenodd" />
//             </svg>
//           </div>
//         </div>

//         <div class="col-span-full">
//           <label for="street-address" class="block text-sm/6 font-medium text-white">Street address</label>
//           <div class="mt-2">
//             <input id="street-address" type="text" name="street-address" autocomplete="street-address" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
//           </div>
//         </div>

//         <div class="sm:col-span-2 sm:col-start-1">
//           <label for="city" class="block text-sm/6 font-medium text-white">City</label>
//           <div class="mt-2">
//             <input id="city" type="text" name="city" autocomplete="address-level2" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
//           </div>
//         </div>

//         <div class="sm:col-span-2">
//           <label for="region" class="block text-sm/6 font-medium text-white">State / Province</label>
//           <div class="mt-2">
//             <input id="region" type="text" name="region" autocomplete="address-level1" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
//           </div>
//         </div>

//         <div class="sm:col-span-2">
//           <label for="postal-code" class="block text-sm/6 font-medium text-white">ZIP / Postal code</label>
//           <div class="mt-2">
//             <input id="postal-code" type="text" name="postal-code" autocomplete="postal-code" class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
//           </div>
//         </div>
//       </div>
//     </div>

//     <div class="border-b border-white/10 pb-12">
//       <h2 class="text-base/7 font-semibold text-white">Notifications</h2>
//       <p class="mt-1 text-sm/6 text-gray-400">We'll always let you know about important changes, but you pick what else you want to hear about.</p>

//       <div class="mt-10 space-y-10">
//         <fieldset>
//           <legend class="text-sm/6 font-semibold text-white">By email</legend>
//           <div class="mt-6 space-y-6">
//             <div class="flex gap-3">
//               <div class="flex h-6 shrink-0 items-center">
//                 <div class="group grid size-4 grid-cols-1">
//                   <input id="comments" type="checkbox" name="comments" checked aria-describedby="comments-description" class="col-start-1 row-start-1 appearance-none rounded-sm border border-white/10 bg-white/5 checked:border-indigo-500 checked:bg-indigo-500 indeterminate:border-indigo-500 indeterminate:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:border-white/5 disabled:bg-white/10 disabled:checked:bg-white/10 forced-colors:appearance-auto" />
//                   <svg viewBox="0 0 14 14" fill="none" class="pointer-events-none col-start-1 row-start-1 size-3.5 self-center justify-self-center stroke-white group-has-disabled:stroke-white/25">
//                     <path d="M3 8L6 11L11 3.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="opacity-0 group-has-checked:opacity-100" />
//                     <path d="M3 7H11" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="opacity-0 group-has-indeterminate:opacity-100" />
//                   </svg>
//                 </div>
//               </div>
//               <div class="text-sm/6">
//                 <label for="comments" class="font-medium text-white">Comments</label>
//                 <p id="comments-description" class="text-gray-400">Get notified when someones posts a comment on a posting.</p>
//               </div>
//             </div>
//             <div class="flex gap-3">
//               <div class="flex h-6 shrink-0 items-center">
//                 <div class="group grid size-4 grid-cols-1">
//                   <input id="candidates" type="checkbox" name="candidates" aria-describedby="candidates-description" class="col-start-1 row-start-1 appearance-none rounded-sm border border-white/10 bg-white/5 checked:border-indigo-500 checked:bg-indigo-500 indeterminate:border-indigo-500 indeterminate:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:border-white/5 disabled:bg-white/10 disabled:checked:bg-white/10 forced-colors:appearance-auto" />
//                   <svg viewBox="0 0 14 14" fill="none" class="pointer-events-none col-start-1 row-start-1 size-3.5 self-center justify-self-center stroke-white group-has-disabled:stroke-white/25">
//                     <path d="M3 8L6 11L11 3.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="opacity-0 group-has-checked:opacity-100" />
//                     <path d="M3 7H11" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="opacity-0 group-has-indeterminate:opacity-100" />
//                   </svg>
//                 </div>
//               </div>
//               <div class="text-sm/6">
//                 <label for="candidates" class="font-medium text-white">Candidates</label>
//                 <p id="candidates-description" class="text-gray-400">Get notified when a candidate applies for a job.</p>
//               </div>
//             </div>
//             <div class="flex gap-3">
//               <div class="flex h-6 shrink-0 items-center">
//                 <div class="group grid size-4 grid-cols-1">
//                   <input id="offers" type="checkbox" name="offers" aria-describedby="offers-description" class="col-start-1 row-start-1 appearance-none rounded-sm border border-white/10 bg-white/5 checked:border-indigo-500 checked:bg-indigo-500 indeterminate:border-indigo-500 indeterminate:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:border-white/5 disabled:bg-white/10 disabled:checked:bg-white/10 forced-colors:appearance-auto" />
//                   <svg viewBox="0 0 14 14" fill="none" class="pointer-events-none col-start-1 row-start-1 size-3.5 self-center justify-self-center stroke-white group-has-disabled:stroke-white/25">
//                     <path d="M3 8L6 11L11 3.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="opacity-0 group-has-checked:opacity-100" />
//                     <path d="M3 7H11" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="opacity-0 group-has-indeterminate:opacity-100" />
//                   </svg>
//                 </div>
//               </div>
//               <div class="text-sm/6">
//                 <label for="offers" class="font-medium text-white">Offers</label>
//                 <p id="offers-description" class="text-gray-400">Get notified when a candidate accepts or rejects an offer.</p>
//               </div>
//             </div>
//           </div>
//         </fieldset>

//         <fieldset>
//           <legend class="text-sm/6 font-semibold text-white">Push notifications</legend>
//           <p class="mt-1 text-sm/6 text-gray-400">These are delivered via SMS to your mobile phone.</p>
//           <div class="mt-6 space-y-6">
//             <div class="flex items-center gap-x-3">
//               <input id="push-everything" type="radio" name="push-notifications" checked class="relative size-4 appearance-none rounded-full border border-white/10 bg-white/5 before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-indigo-500 checked:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:border-white/5 disabled:bg-white/10 disabled:before:bg-white/20 forced-colors:appearance-auto forced-colors:before:hidden" />
//               <label for="push-everything" class="block text-sm/6 font-medium text-white">Everything</label>
//             </div>
//             <div class="flex items-center gap-x-3">
//               <input id="push-email" type="radio" name="push-notifications" class="relative size-4 appearance-none rounded-full border border-white/10 bg-white/5 before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-indigo-500 checked:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:border-white/5 disabled:bg-white/10 disabled:before:bg-white/20 forced-colors:appearance-auto forced-colors:before:hidden" />
//               <label for="push-email" class="block text-sm/6 font-medium text-white">Same as email</label>
//             </div>
//             <div class="flex items-center gap-x-3">
//               <input id="push-nothing" type="radio" name="push-notifications" class="relative size-4 appearance-none rounded-full border border-white/10 bg-white/5 before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-indigo-500 checked:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:border-white/5 disabled:bg-white/10 disabled:before:bg-white/20 forced-colors:appearance-auto forced-colors:before:hidden" />
//               <label for="push-nothing" class="block text-sm/6 font-medium text-white">No push notifications</label>
//             </div>
//           </div>
//         </fieldset>
//       </div>
//     </div>
//   </div>

//   <div class="mt-6 flex items-center justify-end gap-x-6">
//     <button type="button" class="text-sm/6 font-semibold text-white">Cancel</button>
//     <button type="submit" class="rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">Save</button>
//   </div>
// </form>

//      </>
//   )
// }

// export default reserveForm
 