import imgFooter from "../../assets/images/imgFooter.png";
import "./Footer.css";
import { Link, NavLink } from "react-router-dom";
import {
  FaFacebook,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer uk-background-bottom-center">
      <div className="uk-container uk-padding">
        <div className="" data-uk-grid>
          <div className="uk-width-1-5@m">
            <div>
              <img src={imgFooter} alt="logoFooter" />
            </div>
          </div>
          <div className="uk-width-expand@m">
            <div>
              <ul className="uk-subnav uk-subnav-pill siteMap-footer">
                <li>
                  <NavLink
                    to="/DiaDiem"
                    className={({ isActive }) =>
                      isActive ? " nav-active" : ""
                    }
                  >
                    Địa Điểm
                  </NavLink>
                  
                </li>
                <li>
                  <NavLink
                    to="/AmThuc"
                    className={({ isActive }) =>
                      isActive ? " nav-active" : ""
                    }
                  >
                    Ẩm Thực
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/LuuTru"
                    className={({ isActive }) =>
                      isActive ? " nav-active" : ""
                    }
                  >
                    Lưu Trú
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/MuaSam"
                    className={({ isActive }) =>
                      isActive ? " nav-active" : ""
                    }
                  >
                    Mua Sắm
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/LichTrinh"
                    className={({ isActive }) =>
                      isActive ? " nav-active" : ""
                    }
                  >
                    Lịch Trình
                  </NavLink>
                </li>
              </ul>
            </div>
            <div className="info-page-p">
              <p>Đường dây nóng: 0277.3851.869</p>
              <p>Địa chỉ: SỞ VĂN HÓA, THỂ THAO VÀ DU LỊCH TỈNH ĐỒNG THÁP</p>
              <p>
                Số 3, đường Phạm Hữu Lầu - Phường 4 - Thành phố Cao Lãnh - Đồng
                Tháp
              </p>
              <p></p>
              <div>
                <span className="footer_total_visit">Lượt truy cập:</span>
                <strong className="footer_number_visit">1</strong>
              </div>
            </div>
          </div>
          <div className="uk-width-1-3@m">
            <div>Kết nối với chúng tôi</div>
            <div className="social-connect">
              <Link to="/">
                <FaFacebook className="menu-icon" />
              </Link>
              <Link to="/">
                <FaTwitter className="menu-icon" />
              </Link>
              <Link to="/">
                <FaYoutube className="menu-icon" />
              </Link>
              <Link to="/">
                <FaInstagram className="menu-icon" />
              </Link>
              <Link to="/">
                <FaTiktok className="menu-icon" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
