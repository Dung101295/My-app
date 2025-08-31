import { useParams, Link } from "react-router-dom";
import { useState, useMemo } from "react";
import foods from "../data/Amthuc.json";
import shops from "../data/Muasam.json";
import { FaClock, FaPhone, FaMapMarkerAlt, FaDollarSign } from "react-icons/fa";
import "../assets/styles/AmThucDetail.css"; // có thể đổi tên thành PlaceDetail.css
import Comments from "../components/Comments/Comments";

function AtMsDetail() {
  const { id, type } = useParams();
  // ví dụ route: /chi-tiet/amthuc/:id hoặc /chi-tiet/muasam/:id

  // chọn dataset dựa theo type
  const dataset = useMemo(() => {
    if (type === "amthuc") return foods;
    if (type === "muasam") return shops;
    return [];
  }, [type]);

  const place = dataset.find((p) => String(p.id) === id);

  const [active, setActive] = useState(0);

  if (!place) {
    return (
      <div className="uk-container uk-padding">
        <p>Không tìm thấy dữ liệu.</p>
        <Link
          to={type === "muasam" ? "/MuaSam" : "/AmThuc"}
          className="uk-button uk-button-default"
        >
          ← Quay lại danh sách
        </Link>
      </div>
    );
  }

  const gallery =
    Array.isArray(place.gallery) && place.gallery.length > 0
      ? place.gallery
      : [place.image];

  return (
    <div className="uk-container amthuc-detail uk-padding-small">
      {/* Slider ảnh */}
      <div className="main-gallery">
        <img src={gallery[active]} alt={place.title} className="main-img" />
        <div className="thumbs">
          {gallery.map((g, i) => (
            <img
              key={i}
              src={g}
              alt={`${place.title}-${i}`}
              className={i === active ? "active" : ""}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>

      {/* Dải thông tin nhanh */}
      <div className="quick-info uk-flex uk-flex-between uk-flex-middle uk-margin">
        {place.open && place.close && (
          <div>
            <FaClock className="icon-color" /> Mở cửa: {place.open} - Đóng cửa:{" "}
            {place.close}
          </div>
        )}
        {place.phone && (
          <div>
            <FaPhone className="icon-color" /> {place.phone}
          </div>
        )}
        {place.address && (
          <div>
            <FaMapMarkerAlt className="icon-color" /> {place.address}
          </div>
        )}
        {type === "amthuc" ? (
          <button className="uk-button uk-button-primary">Đặt bàn</button>
        ) : (
          <button className="uk-button uk-button-primary">Liên hệ</button>
        )}
      </div>

      {/* Giới thiệu chi tiết */}
      <div className="uk-card uk-card-default uk-card-body">
        <h2 className="title">{place.title}</h2>

        {/* Nếu là Ẩm thực thì có thêm dishType + cost */}
        {type === "amthuc" && (
          <>
            {place.dishType && (
              <p>
                <strong>Loại món ăn chính:</strong> {place.dishType}
              </p>
            )}
            {place.cost && (
              <p>
                <strong>Mức giá trung bình:</strong>{" "}
                <FaDollarSign className="icon-color" />{" "}
                {place.cost.toLocaleString("vi-VN")} Đồng/người
              </p>
            )}
          </>
        )}

        <h4 className="uk-heading-line">
          <span>Giới thiệu</span>
        </h4>
        {/* contentHtml từ JSON */}
        <div
          className="content-html"
          dangerouslySetInnerHTML={{ __html: place.contentHtml || "" }}
        />
      </div>
      <div className="uk-container">
        <Comments threadId={`${type}-${dataset.id}`} />
      </div>
    </div>
  );
}
export default AtMsDetail;
