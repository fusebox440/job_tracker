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
    <div className="w-full max-w-md">
      <form className="space-y-6" onSubmit={handleSignup}>
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Get started</h1>
          <p className="text-gray-400">Create an account to start tracking</p>
        </div>
        
        <div className="space-y-2">
          <FormLabel htmlFor="name" labelHeading="Full Name" />
          <FormInput
            type="text"
            name="name"
            id="name"
            value={name}
            setState={setName}
            placeholder="John Doe"
          />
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
          buttonLabel={loading ? "Creating account..." : "Create account"} 
          onClick={handleSignup}
          disabled={loading}
          className="w-full"
        />
        
        <div className="text-center pt-4 border-t border-gray-700">
          <p className="text-gray-400 text-sm">
            Already have an account?{" "}
            <Link to="/" className="text-indigo-500 hover:text-indigo-400 font-medium transition">
              Sign in
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Signup;
