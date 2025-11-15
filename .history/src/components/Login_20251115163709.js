import React, { useRef, useState } from "react";
import { isValidEmailAndPassword as validateEmailAndPassword } from "../utils/validate";
import { auth, googleProvider } from "../utils/firbase";
import { signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router";
const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const email = useRef(null);
  const password = useRef(null);
  function handleFormSubmit() {
    // Placeholder for form submission logic
    const error = validateEmailAndPassword(
      email?.current?.value,
      password?.current?.value
    );
    if (error) {
      setErrorMessage(error);
      return;
    } else {
      setErrorMessage(null);
    }
  }
  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log("User Signed In:", result.user);
      navigate("/browse");
    } catch (error) {
      console.error("Google Sign-In Error:", error.message);
    }
  };

  return (
    <div
      className="relative w-full h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://assets.nflxext.com/ffe/siteui/vlv3/58622d3e-49bc-482d-8b16-bddc4b672e8e/web/IN-en-20251110-TRIFECTA-perspective_281b0878-5972-49a4-9956-3f0cb5eb039b_large.jpg')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      {/* Netflix Logo */}
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
        alt="Netflix Logo"
        className="absolute top-6 left-8 w-32 drop-shadow-lg"
      />

      {/* Auth Form */}
      <div className="relative z-10 bg-black bg-opacity-40 p-10 rounded-md w-[380px] text-white">
        <h1 className="text-3xl font-bold mb-6">
          {isLogin ? "Sign In" : "Sign Up"}
        </h1>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-4"
        >
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              className="p-3 rounded bg-neutral-700 focus:outline-none"
            />
          )}

          <input
            ref={email}
            type="email"
            placeholder="Email or mobile number"
            className="p-3 rounded bg-neutral-700 focus:outline-none"
          />
          <input
            ref={password}
            type="password"
            placeholder="Password"
            className="p-3 rounded bg-neutral-700 focus:outline-none"
          />
          {errorMessage && (
            <p className="text-red-500 text-sm mt-1">{errorMessage}</p>
          )}
          <button
            className="mt-4 bg-red-600 hover:bg-red-700 p-3 rounded font-semibold"
            onClick={handleFormSubmit}
          >
            {isLogin ? "Sign In" : "Sign Up"}
          </button>
        </form>
        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full bg-white text-black font-semibold p-3 rounded mt-4 flex items-center justify-center gap-2"
        >
          <img
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAA7VBMVEVHcEz/RkL/R0D+SEr/RUD/RkOwjlb/SD7/SE3/SUj/Vzb/VDf9TFb8TVeHoFb/YTD/byn8TVn/jRr/fSL/mxL/SEj+yQn/ohH/tQv+VUb/vQn/wwn+zgj9wQm3xQ39zgT6zQYwhv/7zgowhv8uhv0ek+Avhv7yzAPjywIvhv0whv7PyQHUygIth/y3yAEnivSlxwGSxgUak94fj+h5xAlgwxMLqp8NnsQVlte6xwBNwh45wC0xwDMLt28IrJgJpa0kjPCaxQEpvzsevkkWvVANumQQu18JtXkIsIgTvVYOvGALuWtJwh4OvF8OvF9ccfxCAAAAT3RSTlMAUZvT7P8T//+wiv//kAv6/mD//+V2jv//JKf//0EmxOr/rP7+MEX//x10/6eu//3+/9v///7I//+K//+KS/3/YeX//7dsnv7/////5s3tMAqBMAAAAXFJREFUeAF0jUUCwCAMwDp3d/f9/4krnVt6goQCFzheECVJFHgOPpB5RZHYIKqqyU+vGwpCXkVM07pp2zEQ8hSYiCBf1rsuFrQCvaSahHe+9wMqWHJuOD2E/lYoWsRxkUbBxcdJshY6bEQ3L6fpWmTnXXbxkBcpJTb8UBZFgUX156uyLLHI4Y+YgqL+DZqS0R7n7o4NLQX9GQwbI5tugpKI7wF5Rjd/BiNCCQZfX5BfCwyWrsnagGEYiKKpMkLqgJmZmXn/caKTzGoM7+v4IEiWPQdJ4fMhFujHCzjH7Wny6xFwMB9UKBa4KN3Tl4kh9AZYVJRbpXhVVRGX0asEXNP1a7MM0wQJA+0WFcQtyz7bcFzPAwn+8AkPwmjDcZK6WJGR75zwsCirOo7rpu0SojC2oQUeIF72/TCMY4sUKSj2wX9iXgAHwYgEoKBPizOBgx4EhwnCtxOtDnYTzn1Gnw3wzYQT3zDJrpmXYVjmpj7d/gPknlJE6eZSewAAAABJRU5ErkJggg=="
            alt="Google"
            className="w-5 h-5"
          />
          Sign in with Google
        </button>
        <div className="text-neutral-400 mt-6">
          {isLogin ? "New to Netflix?" : "Already a user?"}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-white ml-1 hover:underline"
          >
            {isLogin ? "Sign up now" : "Sign in now"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
