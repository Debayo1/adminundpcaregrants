"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { EyeIcon } from "@/icons/eye-icon";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/libs/firebase";

const LoginPage = () => {
  const router = useRouter();
  const [logging, setLogging] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const Login = async (data: any) => {
    setLogging(true);
    setErrorMsg("");
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );
      if (userCredential.user) {
        // Set a cookie for middleware/client-side checking if needed, 
        // though Firebase Auth state persistence is usually handled by the SDK.
        // Keeping the cookie pattern as it was used before, but with a token or simple flag.
        Cookies.set("auth", "true", { expires: 1 }); // Expires in 1 day
        router.push("/");
      }
    } catch (error: any) {
      console.error("Login failed", error);
      setErrorMsg("Invalid email or password");
    } finally {
      setLogging(false);
    }
  };

  return (
    <div className="max-w-[500px] mx-auto h-screen flex flex-col items-center justify-center">
      <form
        onSubmit={handleSubmit(Login)}
        className="w-full flex flex-col gap-4 px-4"
      >
        <h2 className="text-2xl font-bold text-center mb-4">Admin Login</h2>

        {errorMsg && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
            <span className="block sm:inline">{errorMsg}</span>
          </div>
        )}

        <label className="w-full flex flex-col gap-1" htmlFor="email">
          <p>Email</p>
          <input
            className="w-full border outline-none rounded-md py-2 pl-2"
            type="email"
            id="email"
            {...register("email", {
              required: "Email is required",
            })}
          />
          <small className="text-[10px] text-red-500">
            {errors.email?.message}
          </small>
        </label>
        <label className="w-full flex flex-col gap-1" htmlFor="password">
          <p>Password</p>
          <div className="w-full flex justify-between items-center border rounded-md px-2 ">
            <input
              className="w-full outline-none py-2"
              type={showPassword ? "text" : "password"}
              id="password"
              {...register("password", {
                required: "Password is required",
              })}
            />
            <EyeIcon onClick={() => setShowPassword(!showPassword)} />
          </div>
          <small className="text-[10px] text-red-500">
            {errors.password?.message}
          </small>
        </label>
        <button
          disabled={logging}
          className="w-full bg-blue-600 text-white rounded-md py-[10px] hover:bg-blue-700 transition"
        >
          {logging ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
