import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./PostDetail.css";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleComment, setVisibleComment] = useState(3); //   set comment

  useEffect(() => {
    async function fetchData() {
      try {
        // Lấy thông tin bài viết
        const postRes = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`
        );
        const postData = await postRes.json();
        setPost(postData);

        // Lấy danh sách comment
        const commentsRes = await fetch(
          `https://jsonplaceholder.typicode.com/comments?postId=${id}` //postID
        );
        const commentsData = await commentsRes.json();
        setComments(commentsData);

        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    }

    fetchData();
  }, [id]);

  if (loading) return <p>Đang tải dữ liệu...</p>;
  if (!post) return <p>Không tìm thấy bài viết</p>;

  // return (
  //   <div>
  //     <h1>{post.title}</h1>
  //     <p>{post.body}</p>

  //     {/* <h2>Bình luận ({comments.length})</h2>
  //     <ul>
  //       {comments.map((c) => (
  //         <li key={c.id}>
  //           <strong>{c.name}</strong> ({c.email})<p>{c.body}</p>
  //         </li>
  //       ))}
  //     </ul> */}
  //     <h2>Bình luận ({comments.length})</h2>
  //     <ul>
  //       {comments.slice(0, visibleComment).map((c) => (
  //         <li key={c.id}>
  //           <strong>{c.name}</strong> ({c.email})<p>{c.body}</p>
  //         </li>
  //       ))}
  //     </ul>

  //     {visibleComment < comments.length && (
  //       <button onClick={() => setVisibleComment(visibleComment + 1)}>
  //         Load more
  //       </button>
  //     )}
  //   </div>
  // );
  return (
    <div>
      <h1>Chi tiết bài viết </h1>
      <h2>{post.title}</h2>
      <p>{post.body}</p>

      <div className="comment-section">
        <h3>Bình luận ({comments.length})</h3>
        <ul className="comment-list">
          {comments.slice(0, visibleComment).map((c) => (
            <li key={c.id} className="comment-item">
              <strong>{c.name}</strong> ({c.email})<p>{c.body}</p>
            </li>
          ))}
        </ul>

        {visibleComment < comments.length && (
          <button
            className="load-more-btn"
            onClick={() => setVisibleComment(visibleComment + 1)}
          >
            Load more
          </button>
        )}
      </div>
    </div>
  );
}
