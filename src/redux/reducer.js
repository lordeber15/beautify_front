import { INVITED } from "../utils/roles";
import {
  GET_ALL_PRODUCTS,
  GET_ALL_CATEGORIES,
  CREATE_PRODUCT,
  SET_USER_INFO,
  LOGOUT,
  SHOW_ERROR,
  CLEAR_ERROR,
  ADD_APPOINTMENT,
} from "./actions";

const initialState = {
  allProducts: [],
  allCategories: [],
  userData: {
    id: null,
    name: null,
    email: null,
    rol: INVITED,
  },
  appointment: {},
  errorState: {
    tittle: null,
    message: null,
  },
};

const rootReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_PRODUCTS:
      return {
        ...state,
        allProducts: [...action.payload],
      };

    //Create product
    case CREATE_PRODUCT:
      return {
        ...state,
        allProducts: [...state.allProducts, action.payload],
      };
    //CATEGORIES
    case GET_ALL_CATEGORIES:
      return {
        ...state,
        allCategories: [...action.payload],
      };
    //SET_USER_INFO
    case SET_USER_INFO:
      return {
        ...state,
        userData: {
          id: action.payload.id,
          name: action.payload.name,
          email: action.payload.email,
          rol: action.payload.rol,
        },
      };

    //LOGOUT
    case LOGOUT:
      return {
        ...state,
        userData: {
          id: null,
          name: null,
          email: null,
          rol: INVITED,
        },
      };
    //Errors
    case SHOW_ERROR:
      return {
        ...state,
        errorState: {
          tittle: action.payload.tittle,
          message: action.payload.message,
        },
      };
    case CLEAR_ERROR:
      return {
        ...state,
        errorState: {
          tittle: null,
          message: null,
        },
      };

    // Appointments
    case ADD_APPOINTMENT:
      return {
        ...state,
        appointment: { ...action.payload }
      };
    default:
      return { ...state };
  }
};

export default rootReducer;
