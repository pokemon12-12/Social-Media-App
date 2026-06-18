import { useContext, useEffect, useState } from "react";
import Post from "./Post";
import { PostListContext } from "../Store/Post-List-Store";
import WelcomeMessage from "./WelcomeMessage";
import Loading from "./Loading";

const Postlist = () => {
  const { PostList, addInitialPosts } = useContext(PostListContext);

  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    setFetching(true);
    fetch("https://dummyjson.com/products?limit=198")
      .then((res) => res.json())
      .then((data) => {
        addInitialPosts(data.products);
        setFetching(false);
      });
  }, []);

  return (
    <div className="post-container">
      {fetching && <Loading></Loading>}
      {!fetching && PostList.length === 0 && <WelcomeMessage />}
      {!fetching &&
        PostList.map((post) => <Post key={post.id} post={post}></Post>)}
    </div>
  );
};
export default Postlist;
