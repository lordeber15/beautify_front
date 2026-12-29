export const GET_ALL_PRODUCTS = "GET_ALL_PRODUCTS";
export const GET_ALL_CATEGORIES = "GET_ALL_CATEGORIES";
export const CREATE_PRODUCT = "CREATE_PRODUCT";
//Errors
export const SHOW_ERROR = "SHOW_ERROR";
export const CLEAR_ERROR = "CLEAR_ERROR";

//login
export const LOGOUT = "LOGOUT";
export const SET_USER_INFO = "SET_USER_INFO";

//Appointments
export const ADD_APPOINTMENT = "ADD_APPOINTMENT";

/* Actions */

export const getAllProducts = (data) => {
  return {
    type: GET_ALL_PRODUCTS,
    payload: data,
  };
};

//Categories
export const getAllCategories = (data) => {
  return {
    type: GET_ALL_CATEGORIES,
    payload: data,
  };
};

export const addProduct = (data) => {
  return {
    type: CREATE_PRODUCT,
    payload: data,
  };
};

//Login
export const setUserInfoAction = (dataUser) => {
  return {
    type: SET_USER_INFO,
    payload: dataUser,
  };
};

export const logout = () => {
  return {
    type: LOGOUT,
  };
};

//Errors

export const showError = (errorData) => {
  return {
    type: SHOW_ERROR,
    payload: errorData,
  };
};
export const clearError = () => {
  return {
    type: CLEAR_ERROR,
  };
};

//appoiments

export const addAppointment = (reservation) => {
  return {
    type: ADD_APPOINTMENT,
    payload: reservation,
  };
};
