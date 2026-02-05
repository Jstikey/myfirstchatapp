import "./App.css";
import Spinner from "./component/spinner/spinner";
import {
  useGlobalContext,
  type chatsProps,
  type userprops,
} from "./context/context";
import { url, usePostFunc } from "./function/postFunct";
import FormCopo from "./component/loginform/loginform";
import { useEffect, useState } from "react";
import { socket } from "./component/loginform/connection";

interface stateProps {
  showModal: Boolean;
  userlist: userprops[];
  usermessage: chatsProps[];
  userInform: string;
}

function App() {
  const { state, dispatch } = useGlobalContext();
  const { showModal, userlist, usermessage, userInform }: stateProps = state;
  const { loading } = usePostFunc();

  const handleSubmit = (
    e: React.SyntheticEvent<HTMLFormElement | SubmitEvent>,
  ) => {
    e.preventDefault();
    socket.emit("sendmessage", message);
    setMessage({ message: "" });
  };

  const handleLogOut = async () => {
    try {
      if (socket.connected) {
        socket.disconnect();
      }
      const response = await fetch(`${url}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      if (data.success) {
        dispatch({ type: "LOGOUT" });
      }
      console.log(data);
    } catch (error) {
      console.log("error", error);
    }
  };

  const [message, setMessage] = useState({ message: "" });
  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setMessage({ message: value });
  };

  const [showUsers, setShowUsers] = useState(false);
  const showAllAciveUsers = () => {
    setShowUsers(!showUsers);
  };

  const [newUser, setNewUser] = useState("");

  useEffect(() => {
    socket.on("userjoined", (userName) => {
      setNewUser(`${userName} joined`);
      setTimeout(() => setNewUser(""), 2000);
    });
  }, []);

  useEffect(() => {
    socket.on("userleft", (userName) => {
      setNewUser(`${userName} left`);
      setTimeout(() => setNewUser(""), 2000);
    });
  });

  useEffect(() => {
    socket.on("userlist", (userList) => {
      dispatch({ type: "USER_LIST", payload: userList });
    });
  }, []);
  useEffect(() => {
    socket.on("receivemessage", (message) => {
      dispatch({ type: "USERS_CHATS", payload: message });
      console.log(message);
    });
  }, []);

  return (
    <div className="fixed bottom-[0] top-[0] left-[0] right-[0] m-auto">
      <div className="flex items-center justify-center chatbox w-[100dvw] h-[100dvh] relative  ">
        {showModal && (
          <div className="modal z-[100] top-[0] left-[0] z-[10] ">
            <FormCopo />
          </div>
        )}

        {loading && (
          <div className="modal top-[0] left-[0] z-[10] border rounded-[5px]">
            <Spinner />
          </div>
        )}

        <main className="border border-[rgba(255,255,255,0.4)] h-[95%] mainchat w-full rounded-[10px] flex flex-col gap-[6px] items-center">
          <div className="w-[98%]  ">
            <div className="bg-[rgba(255,255,255,0.1)] flex justify-between relative rounded-t-[10px] h-[55px] w-full overflow-hidden items-center flex-col">
              <p className="text-[0.8em] online_status">online</p>
              <div className="flex w-full h-full items-center justify-around">
                <button
                  className="sendBtn text-[rgba(255,255,255,0.6)] z-[10] bottom-[0] my-auto "
                  onClick={showAllAciveUsers}
                >
                  {showUsers ? "<" : "friends"}
                </button>

                <span className="text-[0.8em] w-[50%] text-center ">
                  {newUser}
                </span>

                <button
                  onClick={handleLogOut}
                  className="sendBtn  text-[rgba(255,255,255,0.6)] z-[10] bottom-[0] my-auto "
                >
                  logout
                </button>
              </div>
            </div>
          </div>
          <div className=" h-full w-[98%] overflow-hidden relative border border-[rgba(255,255,255,0.3)] ">
            <ul
              className={`activeuserlist flex flex-col text-[0.7em] capitalize !gap-[5px] px-2 overflow-auto no-scroll w-[200px] border border-[rgba(255,255,255,0.3)] bg-[rgba(0,0,128,0.5)] z-[1] absolute h-full top-[0] left-[0] transit `}
              style={{ transform: `translate(${showUsers ? "0" : "-100%"})` }}
            >
              {userlist.map(({ userName, email }, index) => {
                return (
                  <li
                    key={index}
                    className="bg-[rgba(255,255,255,0.8)] text-[rgba(0,0,128,0.5)] font-bold "
                    style={{ padding: "0 4px" }}
                  >
                    <p>user: {userName} </p>
                    <p>email: {email.toLowerCase().slice(0, 5)}...</p>
                  </li>
                );
              })}
            </ul>
            <div className="bg-[rgba(255,255,255,0.1)] relative rounded-[2px] h-[100%] flex flex-col gap-2 !pt-3 !overflow-auto messageListBox ">
              {usermessage.map(({ userName, message }, index) => {
                return (
                  <li
                    style={{
                      justifyContent: userInform !== userName ? "start" : "end",
                    }}
                    key={index}
                    className={`flex messageList`}
                  >
                    <div
                      className="userMessageBox text-[0.8em] !p-1"
                      style={{
                        background:
                          userInform === userName ? "rgba(0,0,128,0.3)" : "",
                        border:
                          userInform === userName ? "1px solid white" : "",
                      }}
                    >
                      <p>{userName === userInform ? "you" : userName}:</p>
                      <p>{message}</p>
                    </div>
                  </li>
                );
              })}
            </div>
          </div>
          <div className="w-[98%]">
            <form action="" onSubmit={handleSubmit}>
              <div className="bg-[rgba(255,255,255,0.2)] relative rounded-[10px] h-[39px]">
                <input
                  value={message.message}
                  onChange={handleOnChange}
                  name="message"
                  type="text"
                  placeholder="Type Message"
                  className="h-full w-full text-[0.9em] !pl-4"
                />
                <button
                  type="submit"
                  className="sendBtn absolute text-[rgba(255,255,255,0.6)] right-[1rem] top-[0] bottom-[0] my-auto z-[10] "
                >
                  send
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
