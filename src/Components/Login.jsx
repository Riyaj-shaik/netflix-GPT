import Header from "./Header";
import { useState, useRef } from "react";
import { checkValidData, checkValidUser } from "../utils/validate";
import { auth } from "../utils/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { USER_AVATAR, BACKGROUND_IMAGE_URL } from "../utils/constants";

const Login = () => {
  const [isSignInForm, setisSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);

  const dispatch = useDispatch();

  const toggleSignInForm = () => {
    setisSignInForm(!isSignInForm);
    setErrorMessage("");
  };

  const handleButtonClick = () => {
    // Validating input data
    let message = "";
    if (!isSignInForm) {
      message = checkValidUser(name.current.value);
      if (message) {
        setErrorMessage(message);
      } else {
        message = checkValidData(email.current.value, password.current.value);
        setErrorMessage(message);
      }
    } else {
      message = checkValidData(email.current.value, password.current.value);
      setErrorMessage(message);
    }

    if (message !== "") {
      return;
    }

    if (!isSignInForm) {
      // Sign Up logic here
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;
          updateProfile(auth.currentUser, {
            displayName: name.current.value,
            photoURL: USER_AVATAR,
          })
            .then(() => {
              // Profile updated!
              const { uid, email, displayName, photoURL } = auth.currentUser;
              dispatch(
                addUser({
                  uid: uid,
                  email: email,
                  displayName: displayName,
                  photoURL: photoURL,
                }),
              );
            })
            .catch((error) => {
              setErrorMessage(error.message);
            });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorMessage);
        });
    } else {
      // Sign In logic here
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorMessage);
        });
    }
  };

  return (
    <div
      className="bg-cover bg-center min-h-screen flex bg-black"
      style={{
        backgroundImage: `url('${BACKGROUND_IMAGE_URL}')`,
      }}
    >
      <div className="bg-black/60 w-full">
        <Header />
        <div className="flex flex-col items-center mt-20">
          <form
            onSubmit={(event) => {
              event.preventDefault();
            }}
            className="bg-black/60 p-8 rounded-lg h-full w-100 flex flex-col justify-content-center align-items-center"
          >
            <h1 className="text-white text-2xl font-bold mb-5 text-center">
              {isSignInForm ? "Sign In" : "Sign Up"}
            </h1>
            {!isSignInForm && (
              <input
                ref={name}
                type="text"
                placeholder="Full Name"
                className="p-2 my-5 rounded text-white bg-black/50 border border-grey-500 focus:outline-none focus:ring-2 focus:ring-white-500"
              />
            )}
            <input
              ref={email}
              type="text"
              placeholder="Email"
              className="p-2 my-5 rounded text-white bg-black/50 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-white-500"
            />
            <input
              ref={password}
              type="password"
              placeholder="Password"
              className="p-2 my-5 rounded text-white bg-black/50 border border-gray-500 focus:outline-none focus:ring-2 focus:ring-white-500"
            />
            <p className="text-red-500 text-sm mt-2">{errorMessage}</p>
            <button
              type="submit"
              className="bg-red-600 text-white p-2 my-5 rounded hover:bg-red-700"
              onClick={handleButtonClick}
            >
              {isSignInForm ? "Sign In" : "Sign Up"}
            </button>
            <p
              className="text-white text-sm mt-5 text-center cursor-pointer"
              onClick={toggleSignInForm}
            >
              {isSignInForm
                ? "New to Netflix? Sign Up here"
                : "Already have an account? Sign In here"}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
