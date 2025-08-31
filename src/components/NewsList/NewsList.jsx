import "./NewsList.css";

// news: [{id, title, desc, date, views, thumb, href}]
function NewsList({ title = "Tin Tức", news = [] }) {
  if (!Array.isArray(news) || news.length === 0) return null;

  const top = news[0];
  const rest = news.slice(1, 5);

  return (
    <div className="uk-card uk-card-default uk-card-small uk-height-1-1">
      <div className="uk-card-header">
        <h4 className="uk-margin-remove">{title}</h4>
      </div>

      {/* Top item */}
      <div className="uk-card-body uk-padding-small ">
        <div className="uk-grid-small" data-uk-grid>
          <div className="uk-width-auto">
            <a href={top.href || "#!"}>
              <img
                src={top.thumb}
                alt={top.title}
                style={{ width: 150, height: 100, objectFit: "cover" }}
              />
            </a>
          </div>
          <div className="uk-width-expand">
            <a
              className="uk-h5 uk-margin-remove uk-link-heading"
              href={top.href || "#!"}
            >
              {top.title}
            </a>
            <p className="uk-text-small uk-margin-small">{top.desc}</p>
            <div className="uk-text-meta">
              <span
                data-uk-icon="calendar"
                className="uk-margin-small-right"
              ></span>
              {top.date}
              <span className="uk-margin-small-left uk-margin-small-right">
              </span>
              <span data-uk-icon="eye" className="uk-margin-small-right"></span>
              {top.views}
            </div>
          </div>
        </div>
      </div>

      {/* List below */}
      <ul className="uk-list uk-list-divider uk-margin-small">
        {rest.map((n) => (
          <li key={n.id} className="uk-padding-small">
            <a className="uk-link-heading" href={n.href || "#!"}>
              {n.title}
            </a>
            <div className="uk-text-meta">
              {n.date} • {n.views} lượt xem
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default NewsList;
