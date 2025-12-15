import { createStore } from "redux";
import { userReducer } from "../reducer/userReducer.js";

export const store = createStore(userReducer);
