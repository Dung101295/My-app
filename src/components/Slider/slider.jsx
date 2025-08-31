import "./slider.css";
import sl1 from "../../assets/images/sl-1.jpeg";
import sl2 from "../../assets/images/sl-2.jpeg";
import sl3 from "../../assets/images/sl-3.jpg";

function Slider() {
  return (
    <div className="slider">
      <div
        className="uk-position-relative uk-visible-toggle"
        data-tabindex="-1"
        data-uk-slideshow="animation: push; min-height: 300; max-height: 600"
      >
        <div className="uk-slideshow-items">
          <div>
            <img src={sl1} alt="" data-uk-cover />
            <div className="uk-position-center uk-position-small uk-text-center uk-light">
              <h2 className="uk-margin-remove">Center</h2>
              <p className="uk-margin-remove">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>
          <div>
            <img src={sl2} alt="" data-uk-cover />
            <div className="uk-position-bottom uk-position-medium uk-text-center uk-light">
              <h3 className="uk-margin-remove">Bottom</h3>
              <p className="uk-margin-remove">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>
          <div>
            <img src={sl3} alt="" data-uk-cover />
            <div className="uk-overlay uk-overlay-primary uk-position-bottom uk-text-center">
              <h3 className="uk-margin-remove">Overlay Bottom</h3>
              <p className="uk-margin-remove">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Slider;
