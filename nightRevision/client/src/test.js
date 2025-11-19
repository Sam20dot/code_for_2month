import { getPost } from "./api/post.js";
const posts = await getPost({ author: "Emma Davis", sortBy: "createdAt", sortOrder: "descending" });
console.log(posts); 