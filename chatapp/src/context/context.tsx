import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import { reducerFunct } from "../reducer/reducerFunc";

export interface chatsProps {
  userName: string;
  message: string;
}

//REDUCER TYPE
export type Action =
  | { type: "SHOWMODAL" }
  | { type: "SET_USER_NAME"; payload: string }
  | { type: "LOGOUT" }
  | { type: "USER_LIST"; payload: userprops[] }
  | { type: "USERS_CHATS"; payload: chatsProps };

// GLOBAL CONTEXT VALUE
interface GlobalContextValue {
  state: any;
  dispatch: Dispatch<any>;
}

const globalContext = createContext<GlobalContextValue | null>(null);

//INITIAL STATE OBJECT

export interface userprops {
  userName: string;
  email: string;
}

export interface initStateProps {
  showModal: boolean;
  userlist: userprops[];
  usermessage: chatsProps[];
  userInform: string;
}

const initState: initStateProps = {
  showModal: true,
  userlist: [],
  usermessage: [],
  userInform: "",
};

//GLOBAL CONTEXT HOOK
export const useGlobalContext = () => {
  const context = useContext(globalContext);
  if (!context) {
    throw new Error("context is wrong");
  }

  return context;
};

//GLOBAL CONTEXT
interface GlobalcontextProps {
  children: ReactNode;
}

const GlobalContext = ({ children }: GlobalcontextProps) => {
  const [state, dispatch] = useReducer(reducerFunct, initState);
  return (
    <globalContext.Provider value={{ state, dispatch }}>
      {children}
    </globalContext.Provider>
  );
};

export default GlobalContext;
