import { useState } from "react";
import Breadcrumb from "../components/Breadcrumb/Breadcrumb";
import NEWS from "../data/News.json";
import { Link } from "react-router-dom";

function News() {
  const [search, setSearch] = useState("");

  const normalize = (s) =>
    (s ?? "")
      .toString()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  const filtered = (Array.isArray(NEWS) ? NEWS : []).filter((item) => {
    if (!search) return true;
    return normalize(item.title).includes(normalize(search));
  });

  return (
    <div className="uk-container uk-padding-small">
      <Breadcrumb items={["Trang chủ", "Tin tức"]} />

      {/* Search bar */}
      <div className="uk-margin">
        <input
          className="uk-input"
          type="text"
          placeholder="Tìm kiếm tin tức..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* News list */}
      <div
        className="uk-grid-small uk-child-width-1-2@s uk-child-width-1-3@m uk-grid-match"
        data-uk-grid
      >
        {filtered.map((news) => (
          <div key={news.id}>
            <div className="uk-card uk-card-default uk-card-hover uk-height-1-1 uk-flex uk-flex-column">
              {/* Ảnh giữ tỉ lệ */}
              <div className="uk-card-media-top uk-cover-container">
                <img src={news.cover} alt={news.title} data-uk-cover />
                <canvas width="800" height="450"></canvas> 
              </div>

              {/* Nội dung */}
              <div className="uk-card-body uk-flex uk-flex-column">
                <h4 className="uk-card-title">{news.title}</h4>
                <p className="uk-text-meta">{news.date}</p>
                <div className="uk-margin-auto-top">
                  <Link
                    to={`/bai-viet/news/${news.id}`}
                    className="uk-button uk-button-text"
                  >
                    Xem chi tiết →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="uk-alert-warning uk-margin-top" data-uk-alert>
          Không tìm thấy tin tức nào.
        </div>
      )}
    </div>
  );
}

export default News;
