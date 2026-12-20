import type { comment } from "./comment";

export interface post{
    _id: string;
    body: string;
    image: string;
    privacy: 'public'| 'privacy';
    user:{
    _id: string;
    name: string;
    username: string;
    photo: string;
        };
    sharedPost: post | null;
    likes: string[];
    createdAt: string;
    commentsCount: number;
    topComment: comment | null;
    sharesCount: number;
    likesCount: number;
    isShare: boolean;
    id: string;
    bookmarked: boolean;

}
