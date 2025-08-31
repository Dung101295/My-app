import { useParams, Link } from "react-router-dom";
import Breadcrumb from "../components/Breadcrumb/Breadcrumb";
import DATA from "../data/Khachsan.json";
import "../assets/styles/LuuTruDetail.css";

const fmt = (n) => Number(n || 0).toLocaleString("vi-VN");

export default function LuuTruDetail() {
  const { id } = useParams();
  const hotel = (Array.isArray(DATA) ? DATA : []).find(
    (x) => String(x.id) === String(id)
  );
  if (!hotel) {
    return (
      <div className="uk-container luutru-detail bg-white uk-padding-small">
        <Breadcrumb items={["Trang chủ", "Lưu trú", "Không tìm thấy"]} />
        <div className="uk-alert-danger uk-padding-small">
          Không tìm thấy nơi lưu trú.
        </div>
        <Link
          to="/luu-tru"
          className="uk-button uk-button-default uk-margin-top"
        >
          ← Quay lại danh sách
        </Link>
      </div>
    );
  }
  const images = hotel.images?.length ? hotel.images : [hotel.image];
  return (
    <div className="uk-container luutru-detail bg-white uk-padding-small">
      <Breadcrumb items={["Trang chủ", "Lưu trú", hotel.title]} />

      {/* Banner */}
      <div className="uk-margin">
        <div className="uk-card uk-card-default uk-card-body uk-text-center">
          <img
            src={hotel.banner || images[0]}
            alt={hotel.title}
            className="uk-border-rounded color-title"
            style={{ maxHeight: "400px", objectFit: "cover", width: "100%" }}
          />
        </div>
      </div>

      {/* Info header */}
      <div
        className="uk-grid-small uk-flex-middle uk-margin-large"
        data-uk-grid
      >
        <div className="uk-width-expand">
          <h2 className="uk-margin-remove color-title">{hotel.title}</h2>
          <p className="uk-text-meta uk-margin-remove-top">
            {hotel.type} • {hotel.address}
            {hotel.address2 ? `, ${hotel.address2}` : ""}
          </p>
          <p className="uk-margin-small-top">
            <span className="uk-margin-right">
              <b>Giờ:</b> {hotel.time}
            </span>
            <span className="uk-margin-right">
              <b>Điện thoại:</b> {hotel.phone}
            </span>
            {hotel.email && (
              <span>
                <b>Email:</b> {hotel.email}
              </span>
            )}
          </p>
        </div>
        <div className="uk-width-auto uk-text-right@s">
          <div className="uk-text-lead uk-text-bold uk-margin-small-bottom">
            {fmt(hotel.cost)}đ / đêm
          </div>
          <Link to="/LuuTru" className="uk-button uk-button-default">
            ← Quay lại
          </Link>
        </div>
      </div>

      {/* Intro / Description */}
      <div className="uk-section-muted uk-padding-small uk-border-rounded uk-margin">
        <h4 className="uk-heading-line">
          <span>Giới thiệu</span>
        </h4>
        <p>{hotel.description || hotel.intro}</p>
      </div>

      {/* Gallery */}
      <div className="uk-margin">
        <h4 className="uk-heading-line">
          <span>Hình ảnh</span>
        </h4>
        <div
          className="uk-grid-small uk-child-width-1-2@s uk-child-width-1-4@m"
          data-uk-grid
        >
          {images.map((src, i) => (
            <div key={i}>
              <div className="uk-card uk-card-default uk-card-body uk-padding-remove">
                <img src={src} alt={`img-${i}`} className="uk-border-rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Services & Policies */}
      <div className="uk-margin-large">
        <div
          className="uk-grid-large uk-child-width-1-2@s uk-grid-match"
          data-uk-grid
        >
          <div>
            <div className="uk-card uk-card-default uk-card-body">
              <h4 className="uk-heading-line">
                <span>Dịch vụ</span>
              </h4>
              <ul className="uk-list ">
                {(hotel.services || []).map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <div className="uk-card uk-card-default uk-card-body">
              <h4 className="uk-heading-line">
                <span>Chính sách</span>
              </h4>
              <ul className="uk-list ">
                {(
                  hotel.policies || [
                    "Nhận phòng/Trả phòng theo giờ ghi chú",
                    "Không hút thuốc trong phòng",
                  ]
                ).map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
