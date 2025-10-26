import { Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Home from "../pages/Home";
import PageNotFound from "../pages/PageNotFound";
import Spinner from "../components/Spinner";
import { checkAuth } from "../redux/slices/authSlice";
import { useEffect } from "react";

const AppRouter = () => {
    const dispatch = useDispatch();
  const { isAuth, checkLoading } = useSelector(
    (state) => state.auth
  );
  useEffect(() => {
    dispatch(checkAuth());

  }, [dispatch]);
  if (checkLoading) return <Spinner />;

  return (
    <Routes>
      <Route
        path="/"
        element={isAuth ? <Home /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/login"
        element={!isAuth ? <Login /> : <Navigate to="/" replace />}
      />
      <Route
        path="/register"
        element={!isAuth ? <Register /> : <Navigate to="/" replace />}
      />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

export default AppRouter;
