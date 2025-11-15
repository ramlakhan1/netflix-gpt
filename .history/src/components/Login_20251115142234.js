import React, { useState } from 'react'

const Login = () => {
 const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="relative h-screen w-full bg-black">
      {/* Background */}
      <img
        className="absolute inset-0 h-full w-full object-cover opacity-40"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/d8d4e9e0-6f9c-44db-a57d-6da36b0f5bd8/6b53295d-c33e-48c5-a510-788665771c2f/IN-en-20230904-popsignuptwoweeks-perspective_alpha_website_small.jpg"
        alt=""
      />
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Form Card */}
      <div className="relative z-10 flex justify-center items-center h-full">
        <div className="bg-black/75 p-14 rounded-lg w-[350px]">
          <h1 className="text-white text-3xl font-semibold mb-7">
            {isLogin ? "Sign In" : "Sign Up"}
          </h1>

          {/* FORM */}
          <form className="flex flex-col space-y-4">
            {!isLogin && (
              <input
                type="text"
                placeholder="Your Name"
                className="px-4 py-3 bg-neutral-800 text-white rounded outline-none"
              />
            )}

            <input
              type="email"
              placeholder="Email or phone number"
              className="px-4 py-3 bg-neutral-800 text-white rounded outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              className="px-4 py-3 bg-neutral-800 text-white rounded outline-none"
            />

            <button className="mt-4 bg-red-600 text-white py-3 rounded font-semibold hover:bg-red-700 transition">
              {isLogin ? "Sign In" : "Sign Up"}
            </button>

            {isLogin && (
              <>
                <div className="text-center text-gray-400 text-sm">OR</div>

                <button className="bg-neutral-700/70 text-white py-3 rounded font-semibold">
                  Use a sign-in code
                </button>

                <div className="text-gray-400 text-sm text-center hover:underline cursor-pointer">
                  Forgot password?
                </div>
              </>
            )}
          </form>

          {/* Bottom Section */}
          <div className="mt-8 text-gray-400 text-sm">
            {isLogin ? (
              <>
                New to Netflix?{" "}
                <span
                  onClick={() => setIsLogin(false)}
                  className="text-white ml-1 hover:underline cursor-pointer"
                >
                  Sign up now.
                </span>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <span
                  onClick={() => setIsLogin(true)}
                  className="text-white ml-1 hover:underline cursor-pointer"
                >
                  Sign in.
                </span>
              </>
            )}
          </div>

          {isLogin && (
            <p className="text-xs text-gray-500 mt-3">
              This page is protected by Google reCAPTCHA to ensure you're not a
              bot.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login