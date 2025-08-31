import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import "./Comments.css";

/**
 * Component bình luận dùng chung
 * 
 * Props:
 *  - threadId: string định danh cho 1 bài (VD: "amthuc:12", "diadiem:5")
 *  - title: tiêu đề hiển thị (mặc định = "Bình luận")
 */
export default function Comments({ threadId, title = "Bình luận" }) {
  const { user } = useAuth();
  const storageKey = useMemo(() => `comments:${threadId}`, [threadId]);

  const [list, setList] = useState([]);
  const [text, setText] = useState("");

  // Load dữ liệu từ localStorage khi mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      setList(raw ? JSON.parse(raw) : []);
    } catch {
      setList([]);
    }
  }, [storageKey]);

  // Lưu xuống localStorage
  const save = (next) => {
    setList(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {}
  };

  // Thêm bình luận
  const add = () => {
    if (!user) return alert("Vui lòng đăng nhập để bình luận.");
    const content = text.trim();
    if (!content) return;

    const cmt = {
      id: Date.now(),
      uid: user.id ?? user.email ?? user.name,
      name: user.name || user.email || "Người dùng",
      content,
      createdAt: new Date().toISOString(),
    };

    save([cmt, ...list]);
    setText("");
  };

  // Xóa bình luận
  const remove = (id) => {
    if (!window.confirm("Xóa bình luận này?")) return;
    save(list.filter((x) => x.id !== id));
  };

  return (
    <div className="cmt-box uk-margin-top">
      <h4 className="uk-heading-line">
        <span>{title}</span>
      </h4>

      {/* Form nhập bình luận */}
      <div className="uk-card uk-card-default uk-card-body uk-margin-small">
        <textarea
          className="uk-textarea"
          rows={3}
          placeholder={
            user ? "Viết bình luận..." : "Đăng nhập để viết bình luận..."
          }
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={!user}
        />
        <div className="uk-margin-small-top uk-text-right">
          <button
            className="uk-button uk-button-primary"
            onClick={add}
            disabled={!user || !text.trim()}
          >
            Gửi bình luận
          </button>
        </div>
      </div>

      {/* Danh sách bình luận */}
      <ul className="uk-comment-list">
        {list.length === 0 && (
          <li className="uk-text-muted">Chưa có bình luận nào.</li>
        )}

        {list.map((c) => (
          <li
            key={c.id}
            className="uk-comment uk-visible-toggle uk-margin-small-bottom"
          >
            <article className="uk-comment-body">
              <header className="uk-comment-header">
                <div className="uk-grid-small uk-flex-middle" data-uk-grid>
                  <div className="uk-width-auto">
                    <img
                      className="uk-comment-avatar"
                      src={`https://api.dicebear.com/6.x/identicon/svg?seed=${encodeURIComponent(
                        c.name
                      )}`}
                      alt=""
                      width="40"
                      height="40"
                    />
                  </div>
                  <div className="uk-width-expand">
                    <h5 className="uk-comment-title uk-margin-remove">
                      <a href="#!">{c.name}</a>
                    </h5>
                    <ul className="uk-comment-meta uk-subnav uk-subnav-divider uk-margin-remove-top">
                      <li>
                        {new Date(c.createdAt).toLocaleString("vi-VN")}
                      </li>
                    </ul>
                  </div>

                  {/* Nút xóa nếu là chủ comment */}
                  {user && user.id === c.uid && (
                    <div className="uk-width-auto">
                      <button
                        className="uk-button uk-button-text uk-text-danger"
                        onClick={() => remove(c.id)}
                      >
                        Xóa
                      </button>
                    </div>
                  )}
                </div>
              </header>

              <div className="uk-margin-small-top">{c.content}</div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
