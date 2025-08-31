import { Link } from "react-router-dom";
import "./CardGrid.css";
import {
  FaHeart,
  FaStar,
  FaMailBulk,
  FaPhone,
  FaLocationArrow,
  FaRss,
} from "react-icons/fa";

const formatCost = (cost) => {
  const n = Number(cost || 0);
  if (!n) return "Miễn phí";
  return n.toLocaleString("vi-VN") + " Đồng"; // 30.000, 500.000, 1.000.000
};

const Stars = ({ value = 0 }) => {
  // hiển thị 5 sao đơn giản: ★☆☆☆☆ (có thể nâng cấp half-star sau)
  const full = Math.floor(value);
  return (
    <span className="stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar key={i} className={i < full ? "star--on" : "star--off"} />
      ))}
      <span className="uk-text-muted uk-margin-small-left">{value}/5</span>
    </span>
  );
};

function CardItemDefault({
  item,
  showLike = true,
  pricePrefix = "Giá: ",
  ctaPrimaryTo = "/",
  ctaPrimaryLabel = "Chi Tiết",
  ctaSecondaryTo = "/",
  ctaSecondaryLabel = "Đặt Bàn",
}) {
  return (
    <div
      className="uk-card uk-card-default uk-card-small card-item-dd uk-transition-toggle"
      data-tabindex="0"
    >
      <div className="uk-card-media-top uk-card img-res uk-text-center">
        <img src={item.image} alt={item.title} />
      </div>

      <div className="uk-card-body ">
        {showLike && !!item.like && (
          <div className="uk-card-badge uk-label">
            <FaHeart /> {item.like}
          </div>
        )}
        <div className="title">
          <h4 className="uk-card-title">{item.title}</h4>
        </div>
        <p>{item.address}</p>
        <p>
          {pricePrefix}
          <span className="uk-text-success">{formatCost(item.cost)}</span>
        </p>
      </div>

      <div className="uk-transition-slide-bottom uk-position-cover card-grid-detail">
        <div className="cg-detail">
          <div className="uk-container">
            <h5>{item.title}</h5>
            <p>{item.address2}</p>
          </div>
        </div>
        <div className="cg-function uk-container uk-card-body">
          <Link to={ctaPrimaryTo} className="chi-tiet">
            {ctaPrimaryLabel}
          </Link>
          <Link to={ctaSecondaryTo} className="dat-ban uk-text-success">
            {ctaSecondaryLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}

function CardItemLuuTru({
  item,
  ctaPrimaryTo = "/",
  ctaPrimaryLabel = "Chi Tiết",
}) {
  return (
    <div
      className="uk-card uk-card-default uk-card-small card-item-dd uk-transition-toggle"
      data-tabindex="0"
    >
      <div className="uk-card-media-top uk-card img-res uk-text-center">
        <Link to={ctaPrimaryTo}>
          <img src={item.image} alt={item.title} />
        </Link>
      </div>

      <div className="uk-card-body">
        {/* Ẩn like ở Lưu trú */}
        <div className="title">
          <h4 className="uk-card-title">
            <Link to={ctaPrimaryTo} className="uk-link-heading">
              {item.title}
            </Link>
          </h4>
        </div>
        <p className="type">{item.type}</p>
        <p>
          <span className="uk-text-success">{formatCost(item.cost)}</span>
        </p>
        {/* Services hiển thị tag (nếu có) */}
        {Array.isArray(item.services) && item.services.length > 0 && (
          <div className="uk-margin-small-top">
            {item.services.slice(0, 3).map((sv) => (
              <span
                key={sv}
                className="uk-label uk-label-success uk-margin-small-right"
              >
                {sv}
              </span>
            ))}
            {item.services.length > 3 && (
              <span className="uk-text-muted">
                +{item.services.length - 3} dịch vụ
              </span>
            )}
          </div>
        )}
      </div>
      <div className="uk-transition-slide-bottom uk-position-cover card-grid-detail">
        <div className="cg-detail">
          <div className="uk-container">
            <h5>{item.title}</h5>
            <p>{item.address2}</p>
          </div>
        </div>
        <div className="cg-function uk-container uk-card-body">
          <Link to={ctaPrimaryTo} className="chi-tiet">
            {ctaPrimaryLabel}
          </Link>
          <Link to="/" className="dat-ban uk-text-success">
            Đặt Phòng
          </Link>
        </div>
      </div>
    </div>
  );
}

function CardItemLuhanh({ item, ctaPrimaryTo = "/" }) {
  return (
    <div className="uk-card uk-card-default uk-card-small uk-padding-small">
      <div className="uk-grid uk-grid-small uk-flex-middle" data-uk-grid>
        <div className="uk-width-1-3@m">
          <Link to={ctaPrimaryTo}>
            <div className="uk-border-circle uk-overflow-hidden uk-container">
              <img
                src={item.logo}
                alt={item.name}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </Link>
        </div>
        <div className="uk-width-expand@m">
          <Link to={ctaPrimaryTo} className="uk-link-heading">
            <h4 className="uk-margin-remove">{item.name}</h4>
          </Link>
          <div className="uk-margin-small">
            <Stars value={item.rating || 0} />
            <span className="uk-text-small uk-text-muted">
              trong {item.reviews} đánh giá
            </span>
          </div>
          <ul className="uk-list uk-list-collapse uk-text-small">
            {item.email && (
              <li>
                <FaMailBulk /> Email: {item.email}
              </li>
            )}
            {item.phone && (
              <li>
                <FaPhone /> Số điện thoại: {item.phone}
              </li>
            )}
            {item.address && (
              <li>
                <FaLocationArrow /> Địa chỉ: {item.address}
              </li>
            )}
            {item.website && (
              <li>
                <FaRss /> Website: {item.website}
              </li>
            )}
          </ul>
          <div className="uk-margin-small-top uk-text-meta">
            {item.companyType} • {item.tourType} • Số chỗ: {item.seats}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CardGrid({
  data = [],
  variant = "default",
  className = "",
  columnsClass = "uk-child-width-1-3@m uk-grid-small uk-grid-match",
  dataGrid = true,

  buildDetailLink, // render link vào chi tiết của tùng mục
  // tuỳ chọn hiển thị chung
  showLike = true,
  pricePrefix = "Giá: ",
  ctaPrimaryTo = "/",
  ctaPrimaryLabel = "Chi Tiết",
  ctaSecondaryTo = "/",
  ctaSecondaryLabel = "Đặt Bàn",
}) {
  const renderItem = (item) => {
    if (variant === "luutru") {
      return (
        <CardItemLuuTru
          item={item}
          ctaPrimaryTo={buildDetailLink ? buildDetailLink(item) : ctaPrimaryTo}
          ctaPrimaryLabel={ctaPrimaryLabel}
        />
      );
    }
    if (variant === "luhanh")
      return (
        <CardItemLuhanh
          item={item}
          ctaPrimaryTo={buildDetailLink ? buildDetailLink(item) : ctaPrimaryTo}
        />
      );
    return (
      <CardItemDefault
        item={item}
        showLike={showLike}
        pricePrefix={pricePrefix}
        ctaPrimaryTo={buildDetailLink ? buildDetailLink(item) : ctaPrimaryTo}
        ctaPrimaryLabel={ctaPrimaryLabel}
        ctaSecondaryTo={ctaSecondaryTo}
        ctaSecondaryLabel={ctaSecondaryLabel}
      />
    );
  };

  const content = data.map((item, idx) => (
    <div key={item.id ?? idx} className={!dataGrid ? "uk-margin-bottom" : ""}>
      {renderItem ? renderItem(item) : <CardItemDefault item={item} />}
    </div>
  ));

  return dataGrid ? (
    <div className={`${columnsClass} ${className}`} data-uk-grid>
      {content}
    </div>
  ) : (
    <div className={`${columnsClass} ${className}`}>{content}</div>
  );
}
