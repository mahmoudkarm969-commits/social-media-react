import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import { postsService } from "../services/postsService";
import type { post } from "../interfaces/post";
import PostCard from "../components/PostCard";
import LoadingScreen from "../components/LoadingScreen";
import { commentsService } from "../services/commentsService";
import type { comment } from "../interfaces/comment";

export default function PostDetails() {

  const { postId } = useParams();
  const [post, setPost] = useState<post>();
  const [comments, setComments] = useState<comment[]>([]);



  async function getPostDetails() {
    const response = await postsService.getPostDetails(postId!);
    setPost(response.data.post);

  }

  async function getPostComment() {
    const response = await commentsService.getPostComments(postId!)
    setComments(response.data.comments);
  }

  useEffect(() => {
    getPostDetails();
    getPostComment();
  }, [getPostDetails, getPostComment]
  );

  return (
    <div>
      <h1>PostDetails</h1>
      {post ? <PostCard comments={comments} {...post} deletePost={async ()=>{postsService.deletePost(post._id)}}  /> : <LoadingScreen />}
    </div>
  );
}

