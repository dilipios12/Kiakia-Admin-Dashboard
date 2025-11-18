// initial state
const initialState = {
  sidebarShow: true,
  theme: 'light',
  user: null,
  token: null,
  users: [],
  dashboardData: null,
};

// reducer
const reducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET': // for general state updates
      return { ...state, ...action.payload };

    case 'TOGGLE_SIDEBAR': // specific action for sidebar toggle
      return { ...state, sidebarShow: !state.sidebarShow };

    case 'LOGOUT': // logout user
      return { ...state, user: null, token: null };

    default:
      return state;
  }
};

export default reducer;
