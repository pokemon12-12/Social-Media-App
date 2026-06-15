import { useContext } from "react";
import { PostListContext } from "../Store/Post-List-Store";

const Post = ({ post }) => {
  const { DeletePost } = useContext(PostListContext);

  return (
    <div className="card post_card">
      <img className="card-img-top" src={post.thumbnail} alt={post.title}></img>
      <div className="card-body">
        <h5 className="card-title">
          {post.id}
          <hr></hr>
          {post.title}
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="bi bi-trash-fill"
              viewBox="0 0 16 16"
              onClick={() => DeletePost(post.id)}
            >
              <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0" />
            </svg>
          </span>
        </h5>
        <p className="card-text">{post.description}</p>
        {post.tags?.map((tag) => (
          <span className="badge text-bg-primary taglist" key={tag}>
            {tag}
          </span>
        ))}
        <div className="alert alert-success alert_message" role="alert">
          This post has been rated by {post.rating} people
        </div>
      </div>
    </div>
  );
};
export default Post;
