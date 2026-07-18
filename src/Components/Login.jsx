import Header from "./Header";
import { useState } from 'react';

const Login = () => {

  const [isSignInForm, setisSignInForm] = useState(true)

  const toggleSignInForm = () => {
    setisSignInForm(!isSignInForm)
  }

  return (
    <div className="bg-cover bg-center h-screen flex bg-black" style={{ backgroundImage: "url('https://assets.nflxext.com/ffe/siteui/vlv3/ffa9d590-69c5-406f-bff9-e2ced3baa6ad/web/IN-en-20260713-TRIFECTA-perspective_75c0557e-9bbb-4149-9913-b87d4d7a30b7_large.jpg')" }}>
      <div className = "bg-black/60 w-full">
        <Header />
        <div className="flex flex-col items-center mt-20">
          <form className="bg-black/60 p-8 rounded-lg h-full w-100 flex flex-col justify-content-center align-items-center">
            <h1 className="text-white text-2xl font-bold mb-5 text-center">
              {isSignInForm ? "Sign In" : "Sign Up"}
            </h1>
            {!isSignInForm && (
              <input type="text" placeholder="Name" className="p-2 my-5 rounded text-white bg-black/50 border border-grey-500 focus:outline-none focus:ring-2 focus:ring-white-500" />
            )}
            <input type="text" placeholder="Email" className="p-2 my-5 rounded text-white bg-black/50 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-white-500" />
            <input type="password" placeholder="Password" className="p-2 my-5 rounded text-white bg-black/50 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-white-500" />
            <button type="submit" className="bg-red-600 text-white p-2 my-5 rounded hover:bg-red-700">Login</button>  
            <p className="text-white text-sm mt-5 text-center cursor-pointer" onClick={toggleSignInForm}>
              {isSignInForm ? "New to Netflix? Sign Up here" : "Already have an account? Sign In here"}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
