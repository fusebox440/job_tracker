import React, { useState } from "react";
import { Button, FormInput, FormLabel } from "../shared";
import { Link } from "react-router-dom";
import { login } from "../../http";
import { isValidEmail } from "../../utils";
import { useDispatch } from "react-redux";
import { setAuth } from "../../feature/user/userSlice";
import { enqueueSnackbar } from "notistack";

const Login = () => {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();

    //validation
    if (!email || !password) {
      enqueueSnackbar("Please fill all the fileds!", {
        variant: "warning",
        anchorOrigin: {
          vertical: "top",
          horizontal: "center",
        },
      });
      return;
    }

    if (!isValidEmail(email)) {
      enqueueSnackbar("Please enter a valid email-id!", {
        variant: "warning",
        anchorOrigin: {
          vertical: "top",
          horizontal: "center",
        },
      });
      return;
    }

    try {
      setLoading(true);
      const { data } = await login({ email, password });
      //set user data in redux store
      dispatch(setAuth(data));

      enqueueSnackbar(data.message, {
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "center",
        },
      });
    } catch (error) {
      console.log(error);
      enqueueSnackbar(error.response.data.message, {
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "center",
        },
      });
    } finally {
      setLoading(false);
      setEmail("");
      setPassword("");
    }
  };

  return (
    <div className="w-full max-w-md">
      <form className="space-y-6" onSubmit={handleLogin}>
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
          <p className="text-gray-400">Sign in to track your applications</p>
        </div>
        
        <div className="space-y-2">
          <FormLabel htmlFor="email" labelHeading="Email Address" />
          <FormInput
            type="email"
            name="email"
            id="email"
            value={email}
            setState={setEmail}
            placeholder="you@example.com"
          />
        </div>
        
        <div className="space-y-2">
          <FormLabel htmlFor="password" labelHeading="Password" />
          <FormInput
            type="password"
            name="password"
            id="password"
            value={password}
            setState={setPassword}
            placeholder="••••••••"
          />
        </div>
        
        <Button 
          buttonLabel={loading ? "Signing in..." : "Sign in"} 
          onClick={handleLogin}
          disabled={loading}
          className="w-full"
        />
        
        <div className="flex items-center justify-between pt-4">
          <div className="flex items-center">
            <div className="flex items-center h-5">
              <input
                id="remember"
                type="checkbox"
                value=""
                className="w-4 h-4 border border-gray-300 rounded  focus:ring-3 focus:ring-blue-300 bg-gray-700 border-gray-600 focus:ring-blue-600 ring-offset-gray-800 focus:ring-offset-gray-800"
              />
            </div>

            <label
              htmlFor="remember"
              className="ms-2 text-sm font-medium  text-gray-300"
            >
              Remember me
            </label>
          </div>
          <a
            href="#"
            className="ms-auto text-sm  hover:underline text-indigo-500"
          >
            Forgot Password?
          </a>
        </div>
        <Button
          buttonLabel={loading ? "Signing in..." : "Sign in"}
          onClick={handleLogin}
          disabled={loading}
        />
        <div className="text-center pt-4 border-t border-gray-700">
          <p className="text-gray-400 text-sm">
            Don't have an account?{" "}
            <Link 
              to="/register" 
              className="text-indigo-500 hover:text-indigo-400 font-medium transition"
            >
              Create one
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
