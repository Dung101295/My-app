import { useMemo, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import places from "../data/places.json";
import "../assets/styles/DiaDiemDetail.css";
import Comments from "../components/Comments/Comments";
import {
  FaPhone,
  FaClock,
  FaMailBulk,
  FaRegMoneyBillAlt,
  FaMapPin,
  FaCalendar,
} from "react-icons/fa";

export default function DiaDiemDetail() {
  const { id } = useParams();

  const place = useMemo(() => {
    const pid = isNaN(Number(id)) ? id : Number(id);
    return places.find((p) => p.id === pid);
  }, [id]);

  // 🔧 Hooks luôn gọi không điều kiện
  const [active, setActive] = useState(0);

  // Tạo gallery (fallback dùng image)
  const gallery = useMemo(() => {
    if (!place) return [];
    return Array.isArray(place.gallery) && place.gallery.length > 0
      ? place.gallery
      : [place.image].filter(Boolean);
  }, [place]);

  // Khi gallery thay đổi, đảm bảo active hợp lệ
  useEffect(() => {
    if (active >= gallery.length) setActive(0);
  }, [gallery, active]);

  // Sau khi khai báo hooks xong mới return sớm nếu không có dữ liệu
  if (!place) {
    return (
      <div className="uk-container uk-padding">
        <div className="uk-alert-warning" data-uk-alert>
          <p>Không tìm thấy địa điểm.</p>
        </div>
        <Link to="/dia-diem" className="uk-button uk-button-default">
          ← Quay lại danh sách
        </Link>
      </div>
    );
  }

  return (
    <div className="uk-container uk-padding-small place-detail">
      <div className="uk-margin-small">
        <Link to="/dia-diem" className="uk-link-text">
          ← Quay lại Địa điểm
        </Link>
      </div>

      <div className="uk-grid-small" data-uk-grid>
        {/* Ảnh lớn + tiêu đề overlay */}
        <div className="uk-width-expand@m">
          <div className="pd-main">
            <div>
              <img
                src={gallery[active]}
                alt={place.title}
                className="pd-main__img"
              />
            </div>
            <div className="pd-main__caption">
              <h3 className="uk-margin-remove">{place.title}</h3>
            </div>
          </div>
        </div>

        {/* Thumbnails dọc */}
        <div className="uk-width-1-4@m">
          <div className="pd-thumbs">
            {gallery.map((src, i) => (
              <button
                key={i}
                className={`pd-thumb ${i === active ? "is-active" : ""}`}
                onClick={() => setActive(i)}
                title={`Ảnh ${i + 1}`}
              >
                <img src={src} alt={`${place.title} - ${i + 1}`} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Giới thiệu ngắn */}
      {(place.intro || place.address || place.time || place.phone) && (
        <div className="uk-card uk-card-default uk-card-body uk-margin-top">
          <h4 className="uk-heading-line">
            <span>Giới thiệu</span>
          </h4>

          <div className="uk-grid-small" data-uk-grid>
            <div className="uk-width-1-2">
              {place.cost != null && (
                <p>
                  <span>
                    {" "}
                    <FaRegMoneyBillAlt className="icon-color" /> Giá:{" "}
                  </span>
                  <strong>
                    {Number(place.cost || 0) === 0
                      ? "Miễn phí"
                      : Number(place.cost || 0).toLocaleString("vi-VN") +
                        " Đồng"}
                  </strong>
                </p>
              )}
              {place.open && (
                <p>
                  <FaClock className="icon-color" /> Mở cửa: {place.open} -{" "}
                  <FaClock className="icon-color" /> Đóng cửa: {place.close}
                </p>
              )}
              <p>
                <FaCalendar className="icon-color" /> Thời gian tham quan tại
                một diểm: Không giới hạn
              </p>
            </div>
            <div className="uk-width-1-2">
              {place.phone && (
                <p className="">
                  <FaPhone className="icon-color" /> {place.phone}
                </p>
              )}
              {place.address && (
                <p className="">
                  <FaMapPin className="icon-color" /> {place.address}
                  {place.address2 ? `, ${place.address2}` : ""}
                </p>
              )}
              {place.email && (
                <p>
                  {" "}
                  <FaMailBulk className="icon-color" /> {place.email}
                </p>
              )}
            </div>
          </div>

          {place.intro && (
            <div className="uk-margin-small-top pd-intro">
              <h3 className="uk-text-center">{place.title}</h3>
              {place.intro.split("\n").map((line, idx) => (
                <p key={idx} className="uk-margin-small">
                  {line}
                </p>
              ))}
            </div>
          )}
          <Comments
            threadId={`diadiem:${place.id}`}
            title="Bình luận về địa điểm"
          />
        </div>
      )}
    </div>
  );
}
