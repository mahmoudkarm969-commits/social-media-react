// import { Avatar, Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from "@heroui/react";
// import { Edit2, MoreHorizontal, Trash } from "lucide-react";
// import { timeAgo } from "../helpers/date";
// import type { comment } from "../interfaces/comment";

// export default function PostComment({ comment }: { comment: comment }) {
//     return (
//         <div className="flex items-start gap-2 pt-1">
//             <Avatar
//                 src={comment.commentCreator.photo}
//                 name={comment.commentCreator.name}
//                 size="sm"
//                 className="shrink-0"
//             />

//             <div className="flex-1 min-w-0">
//                 <div>
//                     <div className="bg-default-100 rounded-2xl px-3 py-2 flex justify-between items-start">
//                         <div>
//                             <p className="text-xs font-semibold">
//                                 {comment.commentCreator.name}
//                             </p>
//                             <p className="text-sm text-default-700 wrap-break-word">
//                                 {comment.content}
//                             </p>
//                         </div>
//                         <Dropdown placement="bottom-end">
//                             <DropdownTrigger>
//                                 <Button
//                                     isIconOnly
//                                     variant="light"
//                                     size="sm"
//                                     radius="full"
//                                     aria-label="More options"
//                                 >
//                                     <MoreHorizontal size={20} />
//                                 </Button>
//                             </DropdownTrigger>
//                             <DropdownMenu aria-label="Profile Actions" variant="flat">
//                                 <DropdownItem key="edit" color="warning" startContent={<Edit2 size={14} />}>
//                                     Edit
//                                 </DropdownItem>
//                                 <DropdownItem key="delete" color="danger" startContent={<Trash size={14} />}>
//                                     Delete
//                                 </DropdownItem>
//                             </DropdownMenu>
//                         </Dropdown>
//                     </div>

//                     <span className="text-xs text-default-400 ml-3 mt-1 block">
//                         {timeAgo(comment.createdAt)}
//                     </span>
//                 </div>

//             </div>
//         </div>
//     )
// }
