import { useContext } from "react";
import Post from "./Post";
import { PostListContext } from "../Store/Post-List-Store";
import WelcomeMessage from "./WelcomeMessage";

const Postlist = () => {
  const { PostList, addInitialPosts } = useContext(PostListContext);

  const handleGetPostclick = (posts) => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        addInitialPosts(data.products);
      });
  };

  return (
    <div className="post-container">
      {PostList.length === 0 && (
        <WelcomeMessage handleGetPostclick={handleGetPostclick} />
      )}
      {PostList.map((post) => (
        <Post key={post.id} post={post}></Post>
      ))}
    </div>
  );
};
export default Postlist;
