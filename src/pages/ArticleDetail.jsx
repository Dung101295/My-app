import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaRegHeart,
  FaPrint,
} from "react-icons/fa";
import festivals from "../data/Lehoi.json"; // [{id,title,date,cover,contentHtml,thumb?...}]
import news from "../data/News.json"; // [{id,title,date,cover,contentHtml,thumb?...}]
import "../assets/styles/ArticleDetail.css";
import Comments from "../components/Comments/Comments";

/**
 * Route gợi ý: /bai-viet/:type/:id
 * - type: "lehoi" | "tintuc"
 * - id: số hoặc chuỗi
 *
 * Yêu cầu dữ liệu:
 *   - title: string
 *   - date: "YYYY-MM-DD" | "DD/MM/YYYY" | chuỗi ngày
 *   - cover: url ảnh đầu bài (tùy chọn)
 *   - contentHtml: string HTML thuần (đã escape đúng trong JSON)
 *   - thumb: url ảnh nhỏ (tùy chọn, dùng cho sidebar)
 */
export default function ArticleDetail() {
  const { type, id } = useParams();

  const { dataset, label } = useMemo(() => {
    if ((type || "").toLowerCase() === "lehoi") {
      return { dataset: festivals, label: "Lễ hội & Sự kiện" };
    }
    return { dataset: news, label: "Tin tức" };
  }, [type]);

  const article = useMemo(() => {
    const key = isNaN(Number(id)) ? id : Number(id);
    return (dataset || []).find((x) => x.id === key);
  }, [dataset, id]);

  const related = useMemo(() => {
    return (dataset || [])
      .filter((x) => x.id !== (isNaN(Number(id)) ? id : Number(id)))
      .slice(0, 6);
  }, [dataset, id]);

  if (!article) {
    return (
      <div className="uk-container uk-padding">
        <div className="uk-alert-warning" data-uk-alert>
          Không tìm thấy bài viết.
        </div>
        <Link to="/" className="uk-button uk-button-default">
          ← Về trang chủ
        </Link>
      </div>
    );
  }

  const shareUrl = typeof window !== "undefined" ? window.location.href : "#";

  return (
    <div className="uk-container uk-padding-small article-detail">
      {/* breadcrumb nhẹ */}
      <div className="uk-text-small uk-margin-small">
        <Link to="/Home">Trang chủ</Link> &nbsp;›&nbsp;{" "}
        <Link to={type === "lehoi" ? "/LeHoi" : "/TinTuc"}>{label}</Link>{" "}
        &nbsp;›&nbsp; <span className="uk-text-muted">{article.title}</span>
      </div>

      {/* tiêu đề */}
      <div className="ad-header uk-text-center">
        <h1 className="ad-title">{article.title}</h1>
        {article.date && <div className="ad-date">{article.date}</div>}
      </div>

      {/* thanh action */}
      <div className="ad-actions uk-flex uk-flex-middle uk-flex-between uk-margin-small-bottom">
        <div className="ad-share uk-flex uk-flex-middle uk-flex-wrap">
          <span className="uk-margin-small-right">Chia sẻ</span>
          <a
            className="ad-share-btn fb"
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
              shareUrl
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            <FaFacebookF />
          </a>
          <a
            className="ad-share-btn tw"
            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
              shareUrl
            )}&text=${encodeURIComponent(article.title)}`}
            target="_blank"
            rel="noreferrer"
          >
            <FaTwitter />
          </a>
          <a
            className="ad-share-btn in"
            href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(
              shareUrl
            )}&title=${encodeURIComponent(article.title)}`}
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedinIn />
          </a>
        </div>
        <div className="ad-tools">
          <button className="uk-button uk-button-text uk-margin-small-right">
            <FaRegHeart /> Thêm vào mục yêu thích
          </button>
          <button
            className="uk-button uk-button-text"
            onClick={() => window.print()}
          >
            <FaPrint /> In
          </button>
        </div>
      </div>

      <div className="uk-grid-small uk-grid-match" data-uk-grid>
        {/* Nội dung chính */}
        <div className="uk-width-expand@m ">
          {article.cover && (
            <div className="ad-cover uk-margin-small-bottom">
              <img src={article.cover} alt={article.title} />
            </div>
          )}

          <div className="uk-margin-remove bg-white" >
            <div className="uk-padding-small">
              <article
                className="ad-content"
                dangerouslySetInnerHTML={{ __html: article.contentHtml || "" }}
              />
            </div>
          </div>
        </div>

        {/* Sidebar liên quan */}
        <aside className="uk-width-1-3@m">
          <div className="ad-side uk-card uk-card-default uk-card-small">
            <div className="uk-card-header uk-text-bold">Khám phá thêm</div>
            <div className="uk-card-body">
              <ul className="uk-list uk-list-divider ad-related">
                {related.map((it) => (
                  <li key={it.id}>
                    <Link
                      to={`/bai-viet/${type}/${it.id}`}
                      className="ad-related-item"
                    >
                      <img
                        src={it.cover}
                        alt={it.title}
                        onError={(e) =>
                          (e.currentTarget.style.display = "none")
                        }
                      />
                      <div className="ad-related-text">
                        <div className="ad-related-title">{it.title}</div>
                        {it.date && (
                          <div className="ad-related-date uk-text-meta">
                            {it.date}
                          </div>
                        )}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      <div className="uk-container">
        <Comments threadId={`${type}-${article.id}`} />
      </div>
    </div>
  );
}
