import type { Action, initStateProps } from "../context/context";

export const reducerFunct = (state: initStateProps, action: Action) => {
  switch (action.type) {
    case "SHOWMODAL": {
      return { ...state, showModal: false };
    }
    case "LOGOUT": {
      return { ...state, showModal: true };
    }
    case "USER_LIST": {
      return { ...state, userlist: action.payload };
    }
    case "USERS_CHATS": {
      return { ...state, usermessage: [...state.usermessage, action.payload] };
    }
    case "SET_USER_NAME": {
      return { ...state, userInform: action.payload };
    }
    default:
      return state;
  }
};
