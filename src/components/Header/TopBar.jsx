import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaCloudSunRain, FaClock, FaSignInAlt } from "react-icons/fa";
import { useAuth } from "../../auth/AuthContext"; // nếu chưa dùng auth, có thể bỏ

import "./TopBar.css";

function formatNowVi(d = new Date()) {
  // Thứ bảy, 30 tháng 8 2025, 05:13:22 SA
  return d.toLocaleString("vi-VN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  }).replace(",", "");
}

export default function TopBar({
  // bạn có thể đẩy nhiệt độ/thời tiết thực vào prop này sau
  temperature = 25,
  weatherIcon = <FaCloudSunRain />
}) {
  const [now, setNow] = useState(formatNowVi());
  const { user, logout } = useAuth?.() || { user: null };

  useEffect(() => {
    const t = setInterval(() => setNow(formatNowVi()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="topbar">
      <div className="uk-container uk-flex uk-flex-between uk-flex-middle">
        {/* Left */}
        <div className="tb-left uk-flex uk-flex-middle">
          <span className="tb-item tb-weather">
            <span className="tb-ico">{weatherIcon}</span>
            <span className="tb-text">{temperature}°C</span>
          </span>
          <span className="tb-sep" />
          <span className="tb-item tb-clock">
            <FaClock className="tb-ico" />
            <span className="tb-text">{now}</span>
          </span>
        </div>

        {/* Right */}
        <div className="tb-right uk-flex uk-flex-middle">
          <a className="tb-flag" href="?lang=en" title="English">EN</a>
          <a className="tb-flag" href="?lang=vi" title="Tiếng Việt">VN</a>

          {user ? (
            <button className="tb-auth" onClick={logout} title="Đăng xuất">
              <FaSignInAlt /> <span className="uk-visible@s">Đăng xuất</span>
            </button>
          ) : (
            <Link className="tb-auth" to="/login" title="Đăng nhập">
              <FaSignInAlt /> <span className="uk-visible@s">Đăng nhập</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
