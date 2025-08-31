import "./FeaturedEvents.css";

// events: [{id, title, image, href, label}]  label ví dụ: "Sự kiện đã qua"
function FeaturedEvents({ title = "Sự Kiện Nổi Bật", events = [] }) {
  if (!Array.isArray(events) || events.length === 0) return null;

  return (
    <div className="uk-card uk-card-default uk-card-small">
      <div className="uk-card-header">
        <h4 className="uk-margin-remove">{title}</h4>
      </div>

      <div className="uk-position-relative" data-uk-slideshow="ratio: 16:9; animation: fade">
        <ul className="uk-slideshow-items">
          {events.map((ev) => (
            <li key={ev.id}>
              <a href={ev.href || "#!"} className="uk-display-block">
                <img src={ev.image} alt={ev.title} data-uk-cover />
              </a>
            </li>
          ))}
        </ul>

        <div className="uk-card-body uk-padding-small">
          <a href={events[0].href || "#!"} className="uk-link-reset">
            <h5 className="uk-margin-remove">{events[0].title}</h5>
          </a>
          {events[0].label && (
            <div className="uk-margin-small-top">
              <span className="uk-label uk-label-danger">{events[0].label}</span>
            </div>
          )}
        </div>

        {/* <ul className="uk-slider-nav uk-dotnav uk-flex-center uk-margin-small-bottom"></ul> */}
      </div>
    </div>
  );
}

export default FeaturedEvents;