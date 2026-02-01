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
    <div className="w-full max-w-lg">
      <form className="space-y-8" onSubmit={handleLogin}>
        {/* Premium Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-ocean-500 via-electric-400 to-ocean-600 rounded-3xl flex items-center justify-center shadow-neon floating">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-100 via-electric-400 to-slate-100 bg-clip-text text-transparent font-display mb-3">
            Welcome back
          </h1>
          <p className="text-slate-400 text-lg">Sign in to continue your career journey</p>
        </div>
        
        {/* Premium Form Fields */}
        <div className="space-y-6">
          <div className="space-y-3">
            <FormLabel htmlFor="email" labelHeading="Email Address" />
            <FormInput
              type="email"
              name="email"
              id="email"
              value={email}
              setState={setEmail}
              placeholder="you@company.com"
            />
          </div>
          
          <div className="space-y-3">
            <FormLabel htmlFor="password" labelHeading="Password" />
            <FormInput
              type="password"
              name="password"
              id="password"
              value={password}
              setState={setPassword}
              placeholder="Enter your password"
            />
          </div>
        </div>
        
        {/* Premium Options */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <input
                id="remember"
                type="checkbox"
                className="w-5 h-5 rounded-lg border-2 border-slate-600 bg-slate-800/60 text-electric-500 focus:ring-electric-400/50 focus:ring-2 transition-all duration-300"
              />
            </div>
            <label htmlFor="remember" className="text-slate-300 font-medium select-none cursor-pointer">
              Remember me
            </label>
          </div>
          
          <a href="#" className="text-electric-400 hover:text-electric-300 font-semibold text-sm transition-colors duration-300 hover:underline">
            Forgot Password?
          </a>
        </div>

        {/* Premium Sign In Button */}
        <Button
          buttonLabel={loading ? "Signing in..." : "Sign in to Dashboard"}
          onClick={handleLogin}
          disabled={loading}
          className="w-full"
          size="lg"
        />
        
        {/* Premium Divider */}
        <div className="relative py-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-800"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 px-6 text-slate-400">
              New to JobTrack?
            </span>
          </div>
        </div>
        
        {/* Premium Sign Up Link */}
        <div className="text-center">
          <p className="text-slate-400 mb-4">
            Join thousands of professionals tracking their career journey
          </p>
          <Link 
            to="/register" 
            className={`
              inline-flex items-center space-x-2 px-6 py-3 
              glass-card rounded-2xl border border-slate-700/50 
              text-electric-400 font-semibold
              hover:bg-electric-500/10 hover:border-electric-400/50 
              hover:text-electric-300 hover:shadow-glow
              transition-all duration-300 group
            `}
          >
            <span>Create your account</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
