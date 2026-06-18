import { useReducer } from "react";
import { createContext } from "react";

export const PostListContext = createContext({
  //this is the consumer of the data
  PostList: [],
  addInitialPosts: () => {},
  AddPost: () => {},
  DeletePost: () => {},
});

// just render the actions aand gets passed to the reeducer context

const PostListReducer = (CurrPostList, action) => {
  if (action.type === "DELETE_POST") {
    return CurrPostList.filter((post) => post.id !== action.payload.postid);
  }

  if (action.type === "ADD_POST") {
    return [action.payload, ...CurrPostList];
  }

  if (action.type === "ADD_INITIAL_POSTS") {
    return action.payload.posts;
  }

  return CurrPostList;
};

//This is the provider of the data

const PostListProvider = ({ children }) => {
  const [PostList, dispatchPost] = useReducer(PostListReducer, []);

  //Methods to perform actions.    

  const AddPost = (id, title, description, tags, ratings) => {
    dispatchPost({
      type: "ADD_POST",
      payload: {
        id,
        title,
        description,
        ratings,
        tags,
      },
    });
  };

  const addInitialPosts = (posts) => {
    dispatchPost({
      type: "ADD_INITIAL_POSTS",
      payload: {
        posts,
      },
    });
  };

  const DeletePost = (postid) => {
    dispatchPost({
      type: "DELETE_POST",
      payload: {
        postid,
      },
    });
  };
  return (
    <PostListContext.Provider
      value={{
        PostList: PostList,
        AddPost: AddPost,
        DeletePost: DeletePost,
        addInitialPosts,
      }}
    >
      {children}
    </PostListContext.Provider>
  );
};

export default PostListProvider;
