import "./loginform.css";
import React, { useState } from "react";
import { usePostFunc, url } from "../../function/postFunct";
import Spinner from "../spinner/spinner";
import { useGlobalContext } from "../../context/context";
import { socket } from "./connection";

const FormCopo = () => {
  const { dispatch } = useGlobalContext();

  const { loading, postToBackend } = usePostFunc();

  const [formValue, setFormValue] = useState({
    username: "",
    email: "",
    password: "",
    isAgree: false,
  });
  const [login, setLogin] = useState("Sign In");

  const inputArray = [
    { placeholder: "Your Name", type: "text", name: "username" },
    { placeholder: "Your email", type: "email", name: "email" },
    { placeholder: "Your password", type: "password", name: "password" },
  ];

  const handleLoginState = () => {
    if (login === "Sign In") {
      setLogin("Sign Up");
    } else {
      setLogin("Sign In");
    }
  };

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormValue((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (
    e: React.SyntheticEvent<HTMLFormElement, SubmitEvent>,
  ) => {
    e.preventDefault();

    if (login === "Sign Up") {
      const data = await postToBackend(`${url}/auth/register`, {
        userName: formValue.username,
        email: formValue.email,
        password: formValue.password,
        isAgree: formValue.isAgree,
      });

      console.log(data);

      setFormValue({ username: "", email: "", password: "", isAgree: false });

      if (
        data.success === true &&
        data.message === "account creation successful"
      ) {
        setLogin("Sign In");
      }
    } else {
      const data = await postToBackend(`${url}/auth/login`, {
        email: formValue.email,
        password: formValue.password,
        isAgree: formValue.isAgree,
      });

      setFormValue({ username: "", email: "", password: "", isAgree: false });

      if (
        !data.success &&
        data.message === "user! does not exit! please create an account"
      ) {
        setLogin("Sign Up");
      }

      if (data.success) {
        socket.connect();
        socket.on("connect", () => {
          console.log("sockete connected", socket.id);
        });

        socket.on("myusername", (userName) => {
          dispatch({ type: "SET_USER_NAME", payload: userName });
        });
        dispatch({ type: "SHOWMODAL" });
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className=" login_form h-[50%] w-[75%] bg-[rgba(255,255,255,0.5)] py-3 relative border border-[rgba(255,255,255,0.7)]   "
    >
      {loading && (
        <div className="modal top-[0] left-[0] z-[10] border rounded-[5px]">
          <Spinner />
        </div>
      )}

      <div className="w-full h-[70%]  px-3 flex flex-col justify-around ">
        <div className="login_form_header  text-[rgba(128,1,128)]">
          <p className="font-[500] text-[1.1em] ">{login} form</p>
        </div>

        <div className="w-full self-start mt-[-30px]  h-[60%] flex flex-col  gap-5">
          <div className="flex flex-col gap-5 text-[black]! text-[0.8em] ">
            {inputArray.map(({ type, placeholder, name }, index) => {
              const isLogin = login === "Sign In" && name === "username";

              if (isLogin) return null;
              return (
                <div
                  key={index}
                  className="border border-[rgba(128,1,128,0.4)] h-[32px] rounded-[3px]"
                >
                  <input
                    onChange={handleOnChange}
                    type={type}
                    className="w-full h-full !pl-2"
                    placeholder={placeholder}
                    name={name}
                    value={formValue[name as "username" | "email" | "password"]}
                    required
                  />
                </div>
              );
            })}
          </div>

          <div className=" text-[rgba(128,1,128)] ">
            <article className="flex items-start flex-col justify-center ">
              <article className="flex gap-1 items-center justify-center">
                <input
                  type="checkbox"
                  className="mt-1"
                  required
                  name="isAgree"
                  checked={formValue["isAgree"]}
                  onChange={handleOnChange}
                />
                <p className="text-[0.6em] ">
                  i agree to the terms and condition
                </p>
              </article>
              <p className="text-[0.6em] pl-4">
                {login === "Sign In"
                  ? " Don't have an account?"
                  : "Already have an account?"}
                <span
                  onClick={handleLoginState}
                  className="pl-1 text-[rgba(128,1,100)] font-bold cursor-pointer"
                >
                  {login === "Sign In" ? "create one" : "sign in"}
                </span>
              </p>
            </article>
          </div>
        </div>
      </div>

      <div className="w-full !mt-5 ">
        <button className="border w-full border-[rgba(128,1,128,0.4)] h-[30px] text-[0.9em] bg-[rgba(128,1,128,0.35)] rounded-[5px] ">
          {login}
        </button>
      </div>
    </form>
  );
};

export default FormCopo;
