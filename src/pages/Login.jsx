import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from?.pathname || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await login({ email, password });
      nav(from, { replace: true });
    } catch (e2) {
      setErr(e2.message || "Đăng nhập thất bại");
    }
  };

  return (
    <div className="uk-container uk-padding-small" style={{maxWidth: 420}}>
      <div className="uk-card uk-card-default uk-card-body">
        <h3 className="uk-card-title">Đăng nhập</h3>
        {err && <div className="uk-alert-danger" data-uk-alert><p>{err}</p></div>}
        <form onSubmit={onSubmit} className="uk-form-stacked">
          <div className="uk-margin">
            <label className="uk-form-label">Email</label>
            <input className="uk-input" value={email} onChange={(e)=>setEmail(e.target.value)} />
          </div>
          <div className="uk-margin">
            <label className="uk-form-label">Mật khẩu</label>
            <input className="uk-input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
          </div>
          <button className="uk-button uk-button-primary uk-width-1-1">Đăng nhập</button>
        </form>
        <div className="uk-margin-top">
          <Link to="/" className="uk-button uk-button-default uk-width-1-1">Về trang chủ</Link>
        </div>
      </div>
    </div>
  );
}