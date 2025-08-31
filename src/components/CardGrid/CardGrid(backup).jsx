import { Link } from "react-router-dom";
import "./CardGrid.css";
import { FaHeart } from "react-icons/fa";

const CardItem = ({ image, title, address, address2, cost, like }) => {
  const formatCost = (cost) => {
    if (!cost || cost === 0) return "Miễn phí";
    return cost.toLocaleString("vi-VN");
  };

  return (
    <div>
      <div
        className="uk-card uk-card-default uk-card-small card-item-dd uk-transition-toggle"
        data-tabindex="0"
      >
        <div className="uk-card-media-top uk-card img-res uk-text-center">
          <img src={image} alt={title} />
        </div>
        <div className="uk-card-body ">
          <div className="uk-card-badge uk-label">
            <FaHeart /> {like}
          </div>
          <div className="title">
            <h4 className="uk-card-title">{title}</h4>
          </div>
          <p className="">{address}</p>
          <p className="uk-text-success">Giá: {formatCost(cost)} Đồng</p>
        </div>
        <div className="uk-transition-slide-bottom uk-position-cover card-grid-detail">
          <Link className="cg-detail">
            <div className="uk-container">
              <h5>{title}</h5>
              <p>{address2}</p>
            </div>
          </Link>
          <div className="cg-function uk-container uk-card-body">
            <Link to="/" className="chi-tiet">
              Chi Tiết
            </Link>
            <Link to="/" className="dat-ban uk-text-success">
              Đặt Bàn
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const CardGrid = ({ data }) => {
  return (
    <div
      className="uk-child-width-1-3@m uk-grid-small uk-grid-match"
      data-uk-grid="true"
    >
      {data.map((item, idx) => (
        <CardItem
          key={idx}
          image={item.image}
          title={item.title}
          address={item.address}
          address2={item.address2}
          cost={item.cost}
          like={item.like}
        />
      ))}
    </div>
  );
};

export default CardGrid;
