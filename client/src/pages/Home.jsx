import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../redux/slices/authSlice";

const Home = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);

  return (
    <div>
      <h1>Welcome {user?.username || "User"}</h1>
      <button onClick={() => dispatch(logoutUser())}>Logout</button>
    </div>
  );
};

export default Home;
