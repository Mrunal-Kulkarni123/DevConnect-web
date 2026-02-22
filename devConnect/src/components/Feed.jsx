import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import axios from "axios";
import { addFeed } from "../utils/feedSlice";
import UserCard from "./userCard";

const Feed = () => {
  const feed = useSelector((store) => store.feed);
  const dispatch = useDispatch();

  const getFeed = async () => {
    if (feed) return;

    try {
      const res = await axios.get(BASE_URL + "/user/feed", {
        withCredentials: true,
      });
      dispatch(addFeed(res.data));
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    getFeed();
  }, []);
  if (!feed) return;
  if (feed.length <= 0) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="bg-base-200 border border-base-300 rounded-2xl shadow-lg px-8 py-10 text-center">
          <p className="text-2xl font-semibold mb-2">😕 No New Users Found</p>
          <p className="text-sm text-gray-500">
            Looks like you've explored everyone for now. Check back later!
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="flex justify-center my-10">
      {feed && <UserCard user={feed[0]} />}
    </div>
  );
};
export default Feed;
