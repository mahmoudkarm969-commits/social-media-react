import type { postUser } from "./postUser";

export interface comment {
    _id: string;
    content: string;
    commentCreator: postUser;
    post: string;
    parentComment: string | null;
    likes: string[];
    createdAt: string;

}