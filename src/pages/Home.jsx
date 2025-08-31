// import Slider from "../components/Slider/slider";
import FeaturedEvents from "../components/FeaturedEvents/FeaturedEvents";
import NewsList from "../components/NewsList/NewsList";
import VideoGallery from "../components/VideoGallery/VideoGallery";
import PopularSection from "../components/PopularSection/PopularSection";

const demoEvents = [
  {
    id: 1,
    title: "Cầu truyền hình kỷ niệm 70 năm Hiệp định Genève…",
    image: "/images/event1.jpg",
    href: "#",
    label: "Sự kiện đã qua",
  },
  {
    id: 2,
    title: "Lễ hội Sen Đồng Tháp 2025",
    image: "/images/event2.jpg",
    href: "#",
  },
  {
    id: 3,
    title: "Tuần lễ Văn hóa – Du lịch",
    image: "/images/event3.jpg",
    href: "#",
  },
];

const demoNews = [
  {
    id: 1,
    title: "Ứng dụng CNTT vào marketing và bán sản phẩm du lịch",
    desc: "Lớp tập huấn do Sở VH-TT&DL phối hợp…",
    date: "03/06/2025",
    views: 1225,
    thumb: "/images/news1.jpg",
    href: "#",
  },
  {
    id: 2,
    title: "Khai mạc Lễ hội Sen 2025",
    date: "01/06/2025",
    views: 980,
    href: "#",
  },
  {
    id: 3,
    title: "Sa Đéc – điểm đến mùa hè",
    date: "29/05/2025",
    views: 412,
    href: "#",
  },
  {
    id: 4,
    title: "Ra mắt tour đêm Tràm Chim",
    date: "27/05/2025",
    views: 356,
    href: "#",
  },
  {
    id: 5,
    title: "Hướng dẫn viên số hoá quy trình",
    date: "24/05/2025",
    views: 288,
    href: "#",
  },
];
const diaDiem = [
  {
    id: 1,
    title: "Khu du lịch sinh thái Gáo Giồng",
    image: "/images/dd1.jpg",
    category: "Địa điểm",
    to: "/dia-diem/gao-giong",
  },
  {
    id: 2,
    title: "Di tích quốc gia đặc biệt Gò Tháp",
    image: "/images/dd2.jpg",
    category: "Địa điểm",
  },
  {
    id: 3,
    title: "Happy Land Hùng Thy",
    image: "/images/dd3.jpg",
    category: "Địa điểm",
  },
  {
    id: 4,
    title: "Vườn quýt hồng Ba Liên",
    image: "/images/dd4.jpg",
    category: "Địa điểm",
  },
  {
    id: 5,
    title: "Vườn quýt hồng Ba Liên",
    image: "/images/dd4.jpg",
    category: "Địa điểm",
  },
  {
    id: 6,
    title: "Vườn quýt hồng Ba Liên",
    image: "/images/dd4.jpg",
    category: "Địa điểm",
  },
  {
    id: 7,
    title: "Vườn quýt hồng Ba Liên",
    image: "/images/dd4.jpg",
    category: "Địa điểm",
  },
];

const khachSan = [
  {
    id: 5,
    title: "Khách sạn Phúc Hotel",
    image: "/images/ks01.jpg",
    category: "Lưu trú",
  },
  {
    id: 6,
    title: "Khách sạn Ngọc Loan",
    image: "/images/ks02.jpg",
    category: "Lưu trú",
  },
  {
    id: 7,
    title: "Khách sạn Phương Ngân",
    image: "/images/ks03.jpg",
    category: "Lưu trú",
  },
  {
    id: 9,
    title: "Khách sạn Thảo Trâm 1",
    image: "/images/ks04.jpg",
    category: "Lưu trú",
  },
  {
    id: 10,
    title: "Khách sạn Thảo Trâm 1",
    image: "/images/ks04.jpg",
    category: "Lưu trú",
  },
  {
    id: 11,
    title: "Khách sạn Thảo Trâm 1",
    image: "/images/ks04.jpg",
    category: "Lưu trú",
  },
];

const amThuc = [
  {
    id: 9,
    title: "Nhà hàng – Trung tâm tiệc cưới DRAGON",
    image: "/images/at1.jpg",
    category: "Ẩm thực",
  },
  {
    id: 10,
    title: "Nhà Hàng Tâm Yến",
    image: "/images/at2.jpg",
    category: "Ẩm thực",
  },
  {
    id: 11,
    title: "Nhà hàng Tư Hảo",
    image: "/images/at3.jpg",
    category: "Ẩm thực",
  },
  {
    id: 12,
    title: "Ẩm Thực Sân Vườn Hoàng Yến",
    image: "/images/at4.jpg",
    category: "Ẩm thực",
  },
  {
    id: 13,
    title: "Nhà hàng Tư Hảo",
    image: "/images/at3.jpg",
    category: "Ẩm thực",
  },
  {
    id: 14,
    title: "Ẩm Thực Sân Vườn Hoàng Yến",
    image: "/images/at4.jpg",
    category: "Ẩm thực",
  },
];

const demoVideos = [
  {
    id: 1,
    youtubeUrl: "https://www.youtube.com/watch?v=5pK240oPsow",
    title: "Tham quan Bảo tàng Bonsai",
  },
  {
    id: 2,
    youtubeUrl: "https://www.youtube.com/watch?v=WeKE5eFeYso&ab_channel=Truy%E1%BB%81nH%C3%ACnh%C4%90%E1%BB%93ngTh%C3%A1p",
    title: "Làng hoa Sa Đéc",
  },
  {
    id: 3,
    youtubeUrl: "https://www.youtube.com/watch?v=oNUxUFnutaw&ab_channel=Dul%E1%BB%8Bch%C4%90%E1%BB%93ngTh%C3%A1p",
    title: "Tràm Chim mùa nước nổi",
  },
];

export default function Home() {
  return (
    <div className="home-page">
      {/* <div className="slide-show uk-margin-bottom">
        <Slider event={demoEvents}></Slider>
      </div> */}
      <div className="uk-container uk-padding-small">
        <div className="uk-grid-small" data-uk-grid>
          {/* Cột trái: Sự kiện (to) */}
          <div className="uk-width-2-3@m">
            <FeaturedEvents events={demoEvents} />
          </div>

          {/* Cột phải: Tin tức */}
          <div className="uk-width-1-3@m">
            <NewsList news={demoNews} />
          </div>

          {/* Hàng dưới: Video (to) */}
          <div className="uk-width-1-1">
            <VideoGallery videos={demoVideos} />
          </div>
        </div>
      </div>
      <div className="uk-container">
        <div className="uk-container uk-padding-small">
          <PopularSection title="Những Địa Điểm Phổ Biến" items={diaDiem} />
          <PopularSection title="Những Khách Sạn Phổ Biến" items={khachSan} />
          <PopularSection title="Những Nhà Hàng Phổ Biến" items={amThuc} />
        </div>
      </div>
    </div>
  );
}
