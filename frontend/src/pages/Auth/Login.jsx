import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useLoginMutation } from "../../redux/api/usersApiSlice";
import { setCredentials } from "../../redux/features/auth/authSlice";
import { toast } from "react-toastify";
import Loader from "../../components/Loader";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [login, { isLoading }] = useLoginMutation();
  const { userInfo } = useSelector((state) => state.auth);
  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get("redirect") || "/";

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [userInfo, redirect, navigate]);

  const submitHandler = async (e) => {
    e.preventDefault()
    try {
      const res = await login({ email , password }).unwrap()
      console.log(res)
      dispatch(setCredentials(res))
    } catch (error) {
      toast.error(error?.data?.msg || error.message)
    }
  }
  return (
    <div>
      <section className="pl-[10rem] flex flex-wrap">
        <div className="mr-[4rem] mt-[5rem]">
          <h1 className="text-2xl font-semibold mb-4"> Sign In</h1>

          <form onSubmit={submitHandler} className="container w-[40rem]">
            <div className="my-2[rem]">
              <label className="block mb-2 text-sm font-medium text-black">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className="mt-1 p-2 border rounded w-full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="my-2[rem]">
              <label className="block mb-2 text-sm font-medium text-black">
                Password
              </label>
              <input
                type="password"
                id="password"
                className="mt-1 p-2 border rounded w-full"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button
              disabled={isLoading}
              type="submit"
              className="rounded cursor-pointer bg-pink-500 text-white my-[1rem] px-4 py-2"
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>
            
            {isLoading && <Loader />}
          </form>
          <div className="">
            <div className="text-black  ">
              New Customer ?{" "}
              <Link
                to={redirect ? `/register?redirect=${redirect}` : `/register`}
                className="text-pink-500 hover:underline"
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Login;
