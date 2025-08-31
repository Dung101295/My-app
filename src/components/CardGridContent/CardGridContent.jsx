import { Link } from "react-router-dom";
import "./CardGridContent.css";

/**
 * props:
 *  - data: array các item { id, image, title, type, description, time, ... }
 *  - buildDetailLink?: (item) => string   // ví dụ: (it) => `/bai-viet/lehoi/${it.id}`
 */
const CardItem = ({ item, detailTo = "/" }) => {
  const { image, title, type, description, time } = item;

  return (
    <div className="card-grid-container">
      <div
        className="uk-card uk-card-default uk-card-small card-item-dd uk-transition-toggle"
        data-tabindex="0"
      >
        <div className="uk-card-media-top uk-card img-res uk-text-center">
          <Link to={detailTo}>
            <img src={image} alt={title} />
          </Link>
        </div>

        <div className="uk-card-body">
          <div className="title">
            <p>
              <Link to={detailTo} className="uk-link-heading">
                {title}
              </Link>
            </p>
          </div>
          <p className="type">{type}</p>
          <p className="description">{description}</p>
        </div>

        <div className="uk-transition-slide-bottom uk-position-cover card-grid-detail">
          <Link to={detailTo} className="cg-detail">
            <div className="uk-container">
              <h5>{title}</h5>
              <p>{time}</p>
            </div>
          </Link>
          <div className="cg-function uk-container uk-card-body">
            <p>{description}</p>
            <Link to={detailTo} className="chi-tiet uk-margin-small">
              Chi Tiết
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const CardGridContent = ({ data = [], buildDetailLink }) => {
  return (
    <div
      className="uk-child-width-1-3@m uk-grid-small uk-grid-match card-grid-content"
      data-uk-grid="true"
    >
      {data.map((item, idx) => (
        <div key={item.id ?? idx}>
          <CardItem
            item={item}
            detailTo={buildDetailLink ? buildDetailLink(item) : "/"}
          />
        </div>
      ))}
    </div>
  );
};

export default CardGridContent;