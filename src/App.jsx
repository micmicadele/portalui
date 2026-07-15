import { useEffect, useRef } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Login from "@pages/Login.jsx";
import Main from "@pages/Main.jsx";
import ProtectedRoutes from "@routes/ProtectedRoutes.jsx";
import { checkAutoLogin, logOutUser } from "@services/AuthServices.js";
import moment from "moment/moment";

function App() {
  const expiry_time = 8 * 60 * 60 * 1000;
  const { token } = useSelector((state) => state.user);
  const timeout = useRef(null);
  const session_key = "session_key";
  const startTime = localStorage.getItem(session_key);
  const now = moment();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // const resetTimer = () => {
  //   clearTimeout(timeout.current);

  //   timeout.current = setTimeout(() => {
  //     logOutUser(token, dispatch, navigate);
  //   }, 30 * 60 * 1000); // 30 minutes
  // };

  useEffect(() => {
    checkAutoLogin(dispatch, navigate);
  }, []);

  // useEffect(() => {
  //   const events = [
  //     "mousemove",
  //     "mousedown",
  //     "keypress",
  //     "scroll",
  //     "touchstart",
  //   ];

  //   events.forEach((event) => window.addEventListener(event, resetTimer));

  //   resetTimer();

  //   return () => {
  //     clearTimeout(timeout.current);

  //     events.forEach((event) => window.removeEventListener(event, resetTimer));
  //   };
  // }, []);
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoutes />}>
          <Route path="/*" exact element={<Main />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
