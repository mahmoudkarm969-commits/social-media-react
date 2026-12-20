import { useEffect, useState } from "react";
import type { post } from "../interfaces/post";
import { postsService } from "../services/postsService";
import PostCard from "../components/PostCard";
import CreatePost from "../components/createPost";
import { addToast } from "@heroui/react";
import { string } from "zod";
import { commentsService } from "../services/commentsService";

export default function Feed() {

  const [posts, setPosts] = useState<post[]>([])

  async function getPosts() {
    const response = await postsService.getAllPosts()

    setPosts(response.data.posts)
  }

  useEffect(() => {
    getPosts();
  }, []
  );

  async function deletePost(postId: string) {
    const response = await postsService.deletePost(postId);
    getPosts();



    addToast({
      title: "success",
      description: "Post deleted successfully",
      color: "success",
    })

  }

  async function deleteComment(postId: string, commentId: string) {
    const response = await commentsService.deleteComment(postId, commentId);
    getPosts();


  }

  return (
    <div>
      <div className="container mx-auto grid gap-8">
        <h1>Feed</h1>
        <CreatePost getPosts={getPosts} />
        {
          posts.map((post) => {
            return <PostCard {...post}
              deletePost={deletePost}
              deleteComment={deleteComment}
              getPosts={getPosts} />;
          })
        }
      </div>
    </div>
  )
}


