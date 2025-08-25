import React, { useState } from "react";
interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}
const DetailPost: React.FC<{ post: Post }> = ({ post }) => {
  return (
    <div style={{ marginBottom: "15px", borderBottom: "1px solid #ccc" }}>
      <p>
        <strong>Id:</strong> {post.id}
      </p>
      <p>
        <strong>Title:</strong> {post.title}
      </p>
      <p>
        <strong>Content:</strong> {post.content}
      </p>
      <p>
        <strong>Author:</strong> {post.author}
      </p>
    </div>
  );
};
const ListPost: React.FC = () => {
  const [posts] = useState<Post[]>([
    {
      id: 1,
      title: "Tại sao nên học ReactJS",
      content: "Học ReactJS dễ đi làm",
      author: "David",
    },
    {
      id: 2,
      title: "Props trong ReactJS",
      content: "Props giúp truyền dữ liệu từ component con xuống component cha",
      author: "Linda",
    },
    {
      id: 3,
      title: "State trong ReactJS là gì?",
      content: "State giúp lưu trữ trạng thái dữ liệu bên trong một component",
      author: "David",
    },
  ]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách bài viết</h2>
      {posts.map((post) => (
        <DetailPost key={post.id} post={post} />
      ))}
    </div>
  );
};

export default ListPost;