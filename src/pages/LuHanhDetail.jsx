import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaStar,
  FaRegStar,
  FaRegClock,
  FaCalendarAlt,
  FaUserFriends,
  FaMapMarkerAlt,
  FaGlobe,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

import companies from "../data/Luhanh.json";
import Comments from "../components/Comments/Comments";
import TourFilterSidebar from "../components/TourFilterSidebar/TourFilterSidebar";

import "../assets/styles/LuHanhDetail.css";

const formatVND = (n) =>
  (Number(n) || 0).toLocaleString("vi-VN", { maximumFractionDigits: 0 }) + " đ";

function Stars({ value = 0 }) {
  const full = Math.floor(value);
  return (
    <span>
      {Array.from({ length: 5 }).map((_, i) =>
        i < full ? (
          <FaStar key={i} className="star on" />
        ) : (
          <FaRegStar key={i} className="star off" />
        )
      )}
    </span>
  );
}

export default function LuHanhDetail() {
  const { id } = useParams();
  const [sortBy, setSortBy] = useState("price-asc");
  const [filters, setFilters] = useState(null);

  // luôn gọi hook
  const company = useMemo(() => {
    const pid = isNaN(Number(id)) ? id : Number(id);
    return companies.find((c) => c.id === pid || String(c.id) === String(id));
  }, [id]);

  // luôn gọi hook, trả [] khi chưa có company
  const tours = useMemo(
    () => (Array.isArray(company?.tours) ? company.tours : []),
    [company]
  );

  // luôn gọi hook
  const sortedTours = useMemo(() => {
    const clone = [...tours];
    switch (sortBy) {
      case "price-asc":
        return clone.sort((a, b) => (a.price || 0) - (b.price || 0));
      case "price-desc":
        return clone.sort((a, b) => (b.price || 0) - (a.price || 0));
      case "days-asc":
        return clone.sort((a, b) => (a.days || 0) - (b.days || 0));
      case "days-desc":
        return clone.sort((a, b) => (b.days || 0) - (a.days || 0));
      default:
        return clone;
    }
  }, [tours, sortBy]);

  // luôn gọi hook
  const filteredTours = useMemo(() => {
    if (!filters) return sortedTours;
    const { priceMin, priceMax, days, type, avail } = filters;
    return sortedTours.filter((t) => {
      const p = Number(t.price || 0);
      const d = Number(t.days || 0);
      if (!isNaN(priceMin) && p < priceMin) return false;
      if (!isNaN(priceMax) && p > priceMax) return false;
      if (!isNaN(days) && d > days) return false; // đổi === nếu muốn
      if (type && t.type !== type) return false;
      if (avail === "available" && !(Number(t.remaining || 0) > 0))
        return false;
      if (avail === "full" && !(Number(t.remaining || 0) === 0)) return false;
      return true;
    });
  }, [sortedTours, filters]);

  // bây giờ mới return sớm (hooks phía trên đã luôn được gọi)
  if (!company) {
    return (
      <div className="uk-container uk-padding">
        <div className="uk-alert-warning" data-uk-alert>
          Không tìm thấy công ty lữ hành.
        </div>
        <Link to="/LuHanh" className="uk-button uk-button-default">
          ← Quay lại danh sách
        </Link>
      </div>
    );
  }

  return (
    <div className="uk-container uk-padding-small luhanh-detail">
      {/* breadcrumb */}
      <div className="uk-margin-small">
        <Link to="/" className="uk-link-text">
          Trang chủ
        </Link>{" "}
        &nbsp;/&nbsp;
        <Link to="/LuHanh" className="uk-link-text">
          Thông tin lữ hành
        </Link>
      </div>

      {/* company */}
      <div className="uk-card uk-card-default uk-card-body">
        <div className="uk-grid-small uk-flex-middle" data-uk-grid>
          <div className="uk-width-auto">
            <div className="lh-logo">
              <img
                src={company.logo || "/images/placeholder.png"}
                alt={company.name}
              />
            </div>
          </div>
          <div className="uk-width-expand">
            <h3 className="uk-margin-remove">{company.name}</h3>
            <div className="uk-flex uk-flex-middle uk-margin-small">
              <Stars value={company.rating || 0} />
              <span className="uk-text-meta uk-margin-small-left">
                {company.rating || 0}/5 trong {company.reviews || 0} đánh giá
              </span>
            </div>
            <ul className="uk-list uk-list-collapse uk-text-small lh-info">
              {company.address && (
                <li>
                  <FaMapMarkerAlt className="icon" /> {company.address}
                </li>
              )}
              {company.email && (
                <li>
                  <FaEnvelope className="icon" /> {company.email}
                </li>
              )}
              {company.phone && (
                <li>
                  <FaPhone className="icon" /> {company.phone}
                </li>
              )}
              {company.website && (
                <li>
                  <FaGlobe className="icon" />{" "}
                  <a href={company.website} target="_blank" rel="noreferrer">
                    {company.website}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* sort */}
      <div className="uk-flex uk-flex-between uk-margin-top uk-margin-small-bottom">
        <h4 className="uk-margin-remove">Các tour của công ty</h4>
        <select
          className="uk-select uk-form-small"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="price-asc">Sắp xếp giá ↑</option>
          <option value="price-desc">Sắp xếp giá ↓</option>
          <option value="days-asc">Số ngày ↑</option>
          <option value="days-desc">Số ngày ↓</option>
        </select>
      </div>

      {/* grid: sidebar + list */}
      <div className="uk-grid-large" data-uk-grid>
        <div className="uk-width-1-4@m">
          <TourFilterSidebar tours={tours} onChange={setFilters} />
        </div>

        <div className="uk-width-expand@m">
          {filteredTours.map((t) => (
            <div key={t.id} className="uk-card uk-card-default tour-row">
              <div className="uk-grid-collapse" data-uk-grid>
                <div className="uk-width-1-3@m tour-thumb">
                  <img
                    src={t.image || "/images/placeholder-wide.jpg"}
                    alt={t.title}
                  />
                </div>
                <div className="uk-width-expand@m uk-padding-small">
                  <h4 className="uk-margin-remove">{t.title}</h4>
                  <div className="uk-text-meta uk-margin-xsmall-top">
                    Đang cập nhật
                  </div>
                  <div
                    className="uk-grid-small uk-margin-small-top"
                    data-uk-grid
                  >
                    <div className="uk-width-1-3@m">
                      <FaRegClock className="icon" /> Giờ đi:{" "}
                      <strong>{t.departTime || "--:--"}</strong>
                    </div>
                    <div className="uk-width-1-3@m">
                      <FaCalendarAlt className="icon" /> Số ngày:{" "}
                      <strong>{t.days}</strong>
                    </div>
                    <div className="uk-width-1-3@m">
                      <FaUserFriends className="icon" /> Số chỗ còn nhận:{" "}
                      <strong>{t.remaining}</strong>
                    </div>
                  </div>
                </div>
                <div className="uk-width-1-4@m uk-flex uk-flex-column uk-flex-between uk-padding-small price-col">
                  <div className="price">{formatVND(t.price)}</div>
                  <div className="uk-text-right">
                    <Link
                      to={`/LuHanh/${company.id}/tour/${t.id}`}
                      className="uk-button uk-button-primary"
                    >
                      Chi tiết
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filteredTours.length === 0 && (
            <div className="uk-alert uk-alert-warning">
              Chưa có tour phù hợp bộ lọc.
            </div>
          )}
        </div>
      </div>
      <Comments
        threadId={`luhanh:${company.id}`}
        title="Bình luận về công ty"
      />
    </div>
  );
}
