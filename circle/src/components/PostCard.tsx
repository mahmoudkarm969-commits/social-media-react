import { Avatar, Card, CardBody, CardHeader, Divider, Button, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Input } from "@heroui/react";
import { Heart, MessageCircle, Share2, MoreHorizontal, Edit2, Trash } from "lucide-react";
import type { post } from "../interfaces/post";
import { timeAgo } from "../helpers/date";
import { Link } from "react-router-dom";
import type { comment } from "../interfaces/comment";
import { useContext, useState } from "react";
import { authContext } from "../contexts/authContext";
import { commentsService } from "../services/commentsService";

interface PostCardProps extends post {
    comments?: comment[];
    deletePost: (postId: string) => Promise<void>;
    deleteComment: (postId: string, commentId: string) => Promise<void>;
    getPosts: () => Promise<void>
}

export default function PostCard({
    body,
    image,
    user,
    createdAt,
    commentsCount,
    topComment,
    sharesCount,
    likesCount,
    _id,
    comments,
    deletePost,
    getPosts,
    deleteComment,
}: PostCardProps) {

    const { user: myUser } = useContext(authContext);
    const [commentContent, setCommentContent] = useState("")
    const [isLoading, setIsLoading] = useState(false)


    async function createComment() {
        setIsLoading(true);
        const response = await commentsService.createComment(_id, commentContent);
        getPosts();
        setCommentContent("")
        setIsLoading(false);

    };




    return (
        <Card className="w-full max-w-2xl mx-auto border border-default-200 shadow-sm">
            {/* User Header */}
            <CardHeader className="flex items-center justify-between px-4 pt-4 pb-2">
                <div className="flex items-center gap-3">
                    <Avatar
                        src={user.photo}
                        name={user.name}
                        size="md"
                        className="shrink-0"
                    />

                    <div className="flex flex-col">
                        <span className="font-semibold text-sm">{user.name}</span>

                        <div className="flex items-center gap-2 text-xs text-default-500">
                            <span>@{user.username}</span>
                            <span>•</span>
                            <span>{timeAgo(createdAt)}</span>
                        </div>
                    </div>
                </div>


                {user._id == myUser?._id &&
                    <Dropdown placement="bottom-end">
                        <DropdownTrigger>
                            <Button
                                isIconOnly
                                variant="light"
                                size="sm"
                                radius="full"
                                aria-label="More options"
                            >
                                <MoreHorizontal size={20} />
                            </Button>
                        </DropdownTrigger>
                        <DropdownMenu aria-label="Profile Actions" variant="flat">
                            <DropdownItem key="edit" color="warning" startContent={<Edit2 size={14} />}>
                                Edit
                            </DropdownItem>
                            <DropdownItem key="delete" color="danger" startContent={<Trash size={14} />} onPress={() => deletePost(_id)}>
                                Delete
                            </DropdownItem>
                        </DropdownMenu>
                    </Dropdown>}


            </CardHeader>

            <CardBody className="px-4 pt-2 pb-3 gap-3">
                {/* Post Body */}
                {body && (
                    <p className="text-sm leading-6 whitespace-pre-wrap wrap-break-word">
                        {body}
                    </p>
                )}

                {/* Post Image */}
                {image && (
                    <div className="overflow-hidden rounded-xl border border-default-100">
                        <img
                            src={image}
                            alt="Post attachment"
                            className="w-full max-h-500 object-cover"
                            loading="lazy"
                        />
                    </div>
                )}

                {/* Engagement Counts */}
                <div className="flex items-center justify-between text-xs text-default-500 py-1">
                    <span>{likesCount} likes</span>

                    <div className="flex items-center gap-3">
                        <span>{commentsCount} comments</span>
                        <span>{sharesCount} shares</span>
                    </div>
                </div>

                <Divider />

                {/* Action Buttons */}
                <div className="flex items-center justify-between">
                    <Button
                        variant="light"
                        size="sm"
                        className="text-default-500"
                        startContent={<Heart size={18} />}
                    >
                        Like
                    </Button>

                    <Link to={"/" + _id} className="text-center">
                        <Button
                            variant="light"
                            size="sm"
                            className="text-default-500"
                            startContent={<MessageCircle size={18} />}
                        >
                            Comment
                        </Button>
                    </Link>

                    <Button
                        variant="light"
                        size="sm"
                        className="text-default-500"
                        startContent={<Share2 size={18} />}
                    >
                        Share
                    </Button>
                </div>

                <div>
                    <Divider />
                    <Input value={commentContent}
                        onChange={(e) => setCommentContent(e.target.value)}
                        className="mt-5"
                        placeholder="Comment..."
                        endContent={<Button isLoading={isLoading} color="primary" onPress={createComment}>Comment</Button>} />
                </div>

                {/* Top Comment */}
                {
                    comments &&
                    comments.map((comment) => <>
                        <Divider />
                        <div className="flex items-start gap-2 pt-1">
                            <Avatar
                                src={comment.commentCreator.photo}
                                name={comment.commentCreator.name}
                                size="sm"
                                className="shrink-0"
                            />

                            <div className="flex-1 min-w-0">
                                <div className="bg-default-100 rounded-2xl px-3 py-2">
                                    <p className="text-xs font-semibold">
                                        {comment.commentCreator.name}
                                    </p>
                                    <p className="text-sm text-default-700 wrap-break-word">
                                        {comment.content}
                                    </p>
                                </div>

                                <span className="text-xs text-default-400 ml-3 mt-1 block">
                                    {timeAgo(comment.createdAt)}
                                </span>


                            </div>
                        </div>
                    </>
                    )}

                {topComment && !comments && (
                    <>
                        <Divider />
                        <div className="flex items-start gap-2 pt-1">
                            <Avatar
                                src={topComment.commentCreator.photo}
                                name={topComment.commentCreator.name}
                                size="sm"
                                className="shrink-0"
                            />

                            <div className="flex-1 min-w-0">
                                <div>
                                    <div className="bg-default-100 rounded-2xl px-3 py-2 flex justify-between items-start">
                                        <div>
                                            <p className="text-xs font-semibold">
                                                {topComment.commentCreator.name}
                                            </p>
                                            <p className="text-sm text-default-700 wrap-break-word">
                                                {topComment.content}
                                            </p>
                                        </div>
                                        <Dropdown placement="bottom-end">
                                            <DropdownTrigger>
                                                <Button
                                                    isIconOnly
                                                    variant="light"
                                                    size="sm"
                                                    radius="full"
                                                    aria-label="More options"
                                                >
                                                    <MoreHorizontal size={20} />
                                                </Button>
                                            </DropdownTrigger>
                                            <DropdownMenu aria-label="Profile Actions" variant="flat">
                                                <DropdownItem key="edit" color="warning" startContent={<Edit2 size={14} />}>
                                                    Edit
                                                </DropdownItem>
                                                <DropdownItem key="delete" color="danger" startContent={<Trash size={14} />} 
                                                onPress={() => deleteComment(_id, topComment._id)}>
                                                    Delete
                                                </DropdownItem>
                                            </DropdownMenu>
                                        </Dropdown>
                                    </div>

                                    <span className="text-xs text-default-400 ml-3 mt-1 block">
                                        {timeAgo(topComment.createdAt)}
                                    </span>
                                </div>

                            </div>
                        </div>
                    </>
                )}
            </CardBody>
        </Card>
    );
}
