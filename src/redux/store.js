// import { legacy_createStore as createStore } from 'redux'
// const initialState = {
//   sidebarShow: true,
//   theme: 'light',
// }
// const changeState = (state = initialState, { type, ...rest }) => {
//   switch (type) {
//     case 'set':
//       return { ...state, ...rest }
//     default:
//       return state
//   }
// }
// const store = createStore(changeState)
// export default store
import { legacy_createStore as createStore } from 'redux';
import reducer from './reducers';

const store = createStore(
  reducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

export default store;
