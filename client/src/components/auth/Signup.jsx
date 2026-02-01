import React, { useState } from "react";
import { Button, FormInput, FormLabel } from "../shared";
import { Link } from "react-router-dom";
import { register } from "../../http";
import { isValidEmail } from "../../utils";
import { useNavigate } from "react-router-dom";
import { enqueueSnackbar } from "notistack";

const Signup = () => {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    //validate
    if (!name || !email || !password) {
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
    setLoading(true);
    try {
      const { data } = await register({ name, email, password });
      enqueueSnackbar(data.message, {
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "center",
        },
      });
      navigate("/");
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
      setName("");
      setEmail("");
      setPassword("");
    }
  };

  return (
    <div className="w-full max-w-lg">
      <form className="space-y-8" onSubmit={handleSignup}>
        {/* Premium Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-success-500 via-electric-400 to-success-600 rounded-3xl flex items-center justify-center shadow-glow floating">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v-3m0 3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-100 via-electric-400 to-slate-100 bg-clip-text text-transparent font-display mb-3">
            Join JobTrack
          </h1>
          <p className="text-slate-400 text-lg">Start tracking your career journey today</p>
        </div>
        
        {/* Premium Form Fields */}
        <div className="space-y-6">
          <div className="space-y-3">
            <FormLabel htmlFor="name" labelHeading="Full Name" />
            <FormInput
              type="text"
              name="name"
              id="name"
              value={name}
              setState={setName}
              placeholder="John Smith"
            />
          </div>
          
          <div className="space-y-3">
            <FormLabel htmlFor="email" labelHeading="Email Address" />
            <FormInput
              type="email"
              name="email"
              id="email"
              value={email}
              setState={setEmail}
              placeholder="john@company.com"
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
              placeholder="Create a strong password"
            />
          </div>
        </div>

        {/* Create Account Button */}
        <Button 
          buttonLabel={loading ? "Creating your account..." : "Create Account"} 
          onClick={handleSignup}
          disabled={loading}
          className="w-full"
          size="lg"
          variant="success"
        />
        
        {/* Premium Divider */}
        <div className="relative py-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-800"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 px-6 text-slate-400">
              Already have an account?
            </span>
          </div>
        </div>
        
        {/* Premium Sign In Link */}
        <div className="text-center">
          <Link 
            to="/" 
            className={`
              inline-flex items-center space-x-2 px-6 py-3 
              glass-card rounded-2xl border border-slate-700/50 
              text-electric-400 font-semibold
              hover:bg-electric-500/10 hover:border-electric-400/50 
              hover:text-electric-300 hover:shadow-glow
              transition-all duration-300 group
            `}
          >
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            <span>Sign in to your account</span>
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Signup;
