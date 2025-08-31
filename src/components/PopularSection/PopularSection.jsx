import { Link } from "react-router-dom";
import { FaCamera, FaHome, FaUtensils } from "react-icons/fa";
import "./PopularSection.css";

/**
 * props:
 * - title: string
 * - items: [{ id, title, image, category?: "Địa điểm"|"Lưu trú"|"Ẩm thực", tagText?, to? }]
 * - perRow: responsive columns for slider items (UIkit classes)
 * - autoplay: boolean (default true)
 * - interval: number ms (default 3500)
 * - pauseOnHover: boolean (default true)
 */
export default function PopularSlider({
  title = "Phổ Biến",
  items = [],
  perRow = "uk-child-width-1-2@s uk-child-width-1-3@m uk-child-width-1-4@l",
  autoplay = true,
  interval = 3500,
  pauseOnHover = true,
}) {
  const getTag = (it) => {
    const label = it.tagText || it.category || "Địa điểm";
    switch ((it.category || label).toLowerCase()) {
      case "lưu trú":
        return { text: label, icon: <FaHome />, color: "#ff8a00" };
      case "ẩm thực":
        return { text: label, icon: <FaUtensils />, color: "#2ecc71" };
      default:
        return { text: label, icon: <FaCamera />, color: "#ff3d3d" };
    }
  };

  if (!Array.isArray(items) || items.length === 0) return null;

  // UIkit slider options
  const sliderOpts = [
    `autoplay:${autoplay ? "true" : "false"}`,
    `autoplay-interval:${interval}`,
    `pause-on-hover:${pauseOnHover ? "true" : "false"}`,
    "finite:false",
    "center:false",
  ].join(";");

  return (
    <div className="popular-section uk-margin-bottom">
      <div className="uk-text-bold popular-title">{title}</div>
      <div className="bg-white uk-padding-small" data-uk-slider={sliderOpts}>
        <div className="uk-position-relative">
          <div className="uk-slider-container">
            <ul className={`uk-slider-items uk-grid uk-grid-small ${perRow}`}>
              {items.map((it) => {
                const tag = getTag(it);
                return (
                  <li key={it.id}>
                    <div className="popular-card uk-card uk-card-default uk-card-small">
                      <Link to={it.to || "#"} className="popular-thumb">
                        <img src={it.image} alt={it.title} />
                        <span
                          className="popular-badge"
                          style={{ backgroundColor: tag.color }}
                        >
                          <i className="popular-badge-icon">{tag.icon}</i>
                          <span>{tag.text}</span>
                        </span>
                        <span className="popular-caption">
                          <span className="popular-caption__text">
                            {it.title}
                          </span>
                        </span>
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
