import type { comment } from "../interfaces/comment";
import type { CreatedComment } from "../interfaces/createdComment";
import type { CreatedPost } from "../interfaces/createdPost";
import type { post } from "../interfaces/post";
import type { commentsPagination, pagination } from "./pagination";

export type postsResponse = {
    success: boolean;
    message: boolean;
    data: {
        posts: post[];
    };
    meta: {
        pagination: pagination;
    };
}

export type SinglePostResponse = {
    success: boolean;
    message: string;
    data: {
        post: post;
    };
}

export type commentsResponse = {
    success: boolean;
    message: boolean;
    data: {
        comments: comment[];
    };
    meta: {
        pagination: commentsPagination;
    };
}


export type CreatePostResponse = {
    success: boolean;
    message: string;
    data: {
        post: CreatedPost;
    };
}

export type DeletePostResponse = CreatePostResponse;


export interface CreateCommentResponse {
    success: boolean;
    message: string;
    data: {
        comment: CreatedComment;
    };
}



