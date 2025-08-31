import React, { useMemo, useState } from "react";
import "./VideoGallery.css";

// Utils: lấy id từ url hoặc id
const getYouTubeId = (urlOrId = "") => {
  const s = String(urlOrId).trim();

  // đã là id 11 ký tự
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;

  // mọi dạng url phổ biến
  const patterns = [
    /(?:v=|vi=)([a-zA-Z0-9_-]{11})/,           // ...watch?v=ID
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,          // youtu.be/ID
    /\/embed\/([a-zA-Z0-9_-]{11})/,            // /embed/ID
    /\/shorts\/([a-zA-Z0-9_-]{11})/,           // /shorts/ID
  ];
  for (const re of patterns) {
    const m = s.match(re);
    if (m) return m[1];
  }
  return ""; // không parse được
};

const thumbFromId = (id, quality = "hqdefault") =>
  id ? `https://img.youtube.com/vi/${id}/${quality}.jpg` : "";

export default function VideoGallery({ title = "Video", videos = [] }) {
  // Chuẩn hoá dữ liệu: tạo id + thumb từ url/id
  const items = useMemo(
    () =>
      (Array.isArray(videos) ? videos : []).map((v) => {
        const vid = getYouTubeId(v.youtubeUrl || v.youtubeId || "");
        return {
          ...v,
          _videoId: vid,
          _thumb: v.thumb || thumbFromId(vid, "hqdefault"),
        };
      }).filter((v) => v._videoId), // bỏ item không parse được id
    [videos]
  );

  const [active, setActive] = useState(0);
  if (items.length === 0) return null;

  const current = items[Math.min(active, items.length - 1)];

  return (
    <div className="uk-card uk-card-default uk-card-small">
      <div className="uk-card-header">
        <h4 className="uk-margin-remove">{title}</h4>
      </div>

      <div className="uk-card-body">
        {/* video chính */}
        <div className="uk-margin-small-bottom">
          <div className="uk-responsive-width uk-responsive-height">
            <iframe
              width="100%"
              height="315"
              src={`https://www.youtube.com/embed/${current._videoId}`}
              title={current.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <div className="uk-margin-small-top uk-text-bold">
            {current.title}
          </div>
        </div>

        {/* danh sách thumb dọc */}
        <div className="uk-flex uk-flex-column uk-overflow-auto" style={{ maxHeight: 320 }}>
          {items.map((v, idx) => (
            <button
              key={v.id ?? v._videoId}
              className={`video-thumb uk-button uk-button-text uk-text-left ${idx === active ? "is-active" : ""}`}
              onClick={() => setActive(idx)}
            >
              <img
                src={v._thumb}
                alt={v.title}
                width="96"
                height="54"
                style={{ objectFit: "cover", marginRight: 8 }}
                loading="lazy"
              />
              <span>{v.title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
