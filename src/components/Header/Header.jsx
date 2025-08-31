import { Link, NavLink } from "react-router-dom";
import "./Header.css";
import reactLogo from "../../assets/images/logoDuLichDT2.png";
import TopBar from "./TopBar";
// Icon từ react-icons (FontAwesome)
import {
  FaCloudSun, // Thời tiết
  FaLandmark, // Lịch sử / Kiến trúc
  FaAsterisk, // Logo & Slogan (biểu tượng chung)
  FaMapMarkedAlt, // Điểm Du Lịch
  FaPrayingHands, // Tâm Linh
  FaTheaterMasks, // Văn Hoá
  FaTools, // Làng Nghề
  FaBook, // Lịch sử
  FaBuilding, // Kiến Trúc
  FaLeaf, // Du lịch Sinh Thái
  FaUtensils, // Ăn uống
  FaGlobe, // Ẩm Thực Quốc Tế
  FaMapMarkerAlt, // Địa điểm ăn uống
  FaMoon, // Giải trí đêm
} from "react-icons/fa";

const tourDT = [
  { icon: FaCloudSun, label: "Thời Tiết Đồng Tháp", path: "/" },
  { icon: FaLandmark, label: "Lịch Sử Đồng Tháp", path: "/" },
  { icon: FaAsterisk, label: "Logo và Slogan Đồng Tháp", path: "/" },
];

const tourDDDL = [
  { icon: FaMapMarkedAlt, label: "Điểm Du Lịch", path: "/DiaDiem" },
  { icon: FaPrayingHands, label: "Tâm Linh", path: "/DiaDiem?type=Tâm Linh" },
  { icon: FaTheaterMasks, label: "Văn Hoá", path: "/DiaDiem?type=Văn hoá" },
  { icon: FaTools, label: "Làng Nghề", path: "/DiaDiem?type=Làng Nghề" },
  { icon: FaBook, label: "Lịch Sử", path: "/DiaDiem?type=Lịch Sử" },
  { icon: FaBuilding, label: "Kiến Trúc", path: "/DiaDiem?type=Kiến Trúc" },
  {
    icon: FaLeaf,
    label: "Du Lịch Sinh Thái",
    path: "/DiaDiem?type=Du Lịch Sinh Thái",
  },
];

const tourAA = [
  { icon: FaUtensils, label: "Ẩm Thực Địa Phương", path: "/AmThuc?type=" },
  { icon: FaGlobe, label: "Ẩm Thực Quốc Tế", path: "/AmThuc?type=" },
  { icon: FaMapMarkerAlt, label: "Địa điểm ăn", path: "/AmThuc?type=" },
  { icon: FaMoon, label: "Giải trí đêm", path: "/AmThuc?type=" },
];

function Header() {
  return (
    <header className="header">
      <TopBar temperature={25} />
      <div className="uk-navbar-container" data-uk-navbar="dropbar: true;">
        <div className="uk-navbar-center my-nav-tab">
          <div className="uk-navbar-center-left">
            <ul className="uk-navbar-nav">
              <li>
                <Link to="/">
                  Đồng Tháp <span data-uk-navbar-parent-icon></span>
                </Link>
                <div className="uk-navbar-dropdown header-dropdown">
                  <ul
                    className="uk-nav uk-navbar-dropdown-nav uk-child-width-expand uk-flex-center grid-box-1 menu-icons"
                    data-uk-grid
                  >
                    {tourDT.map((item, index) => {
                      return (
                        <li key={index}>
                          <Link to={item.path}>
                            <item.icon className="menu-icon" />
                            <span>{item.label}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>

              <li>
                <NavLink
                  to="/DiaDiem"
                  className={({ isActive }) =>
                    "uk-navbar-item" + (isActive ? " nav-active" : "")
                  }
                >
                  Du Lịch <span data-uk-navbar-parent-icon></span>
                </NavLink>
                <div className="uk-navbar-dropdown header-dropdown">
                  <ul
                    className="uk-nav uk-navbar-dropdown-nav uk-child-width-expand uk-flex-center grid-box-1 menu-icons"
                    data-uk-grid
                  >
                    {tourDDDL.map((item, index) => {
                      return (
                        <li key={index}>
                          <Link to={item.path}>
                            <item.icon className="menu-icon" />
                            <span>{item.label}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>

              <li>
                <NavLink
                  to="/AmThuc"
                  className={({ isActive }) =>
                    "uk-navbar-item" + (isActive ? " nav-active" : "")
                  }
                >
                  Ẩm Thực <span data-uk-navbar-parent-icon></span>
                </NavLink>
                <div className="uk-navbar-dropdown header-dropdown">
                  <ul
                    className="uk-nav uk-navbar-dropdown-nav uk-child-width-expand uk-flex-center grid-box-1 menu-icons"
                    data-uk-grid
                  >
                    {tourAA.map((item, index) => {
                      return (
                        <li key={index}>
                          <Link to={item.path}>
                            <item.icon className="menu-icon" />
                            <span>{item.label}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>

              <li>
                <NavLink
                  to="/LeHoi"
                  className={({ isActive }) =>
                    "uk-navbar-item" + (isActive ? " nav-active" : "")
                  }
                >
                  Lễ Hội
                </NavLink>
              </li>
            </ul>
          </div>

          <Link to="/home" className="uk-navbar-item uk-logo">
            <img
              src={reactLogo}
              alt="Logo Du Lịch"
              style={{ height: "4rem" }}
            />
          </Link>

          <div className="uk-navbar-center-right">
            <ul className="uk-navbar-nav">
              <li>
                <NavLink
                  to="/MuaSam"
                  className={({ isActive }) =>
                    "uk-navbar-item" + (isActive ? " nav-active" : "")
                  }
                >
                  Mua Sắm
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/LuuTru"
                  className={({ isActive }) =>
                    "uk-navbar-item" + (isActive ? " nav-active" : "")
                  }
                >
                  Lưu Trú
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/LuHanh"
                  className={({ isActive }) =>
                    "uk-navbar-item" + (isActive ? " nav-active" : "")
                  }
                >
                  Lữ Hành
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/TinTuc"
                  className={({ isActive }) =>
                    "uk-navbar-item" + (isActive ? " nav-active" : "")
                  }
                >
                  Tin Tức
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
