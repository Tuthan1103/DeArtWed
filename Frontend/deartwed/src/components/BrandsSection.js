import React from 'react';
import '../styles/BrandsSection.css';
import placeholder from '../image/logo1.png'; // Thay hình thật vào nhé
import { FaChevronRight } from 'react-icons/fa';

function BrandsSection() {
  return (
    <div className="brands-section-container">
    <div className="container my-4 brands-section">
      <div className="row">
        {/* Brands Left Column */}
        <div className="col-md-8">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="section-title">Brands</h4>
            <a href="#" className="see-all">Tất cả <FaChevronRight/></a>
          </div>
          <hr className="title-hr"/>

          <div className="row">
            <div className="col-md-7">
              <div className="card border-0">
                <img src={placeholder} className="card-img-top rounded" alt="brand-large"/>
                <div className="card-body p-0 pt-3">
                  <h5 className="card-title fw-bold">Điểm tin tuần: CHAGEE bị tẩy chay do ứng dụng chứa hình ảnh đường lưỡi bò; Facebook cho phé…</h5>
                  <p className="card-text text-secondary">Cùng nhìn lại các tin tức nổi bật và chiến dịch sáng tạo của thương hiệu trong tuần vừa qua với series Điểm tin...</p>
                  <div className="author-info d-flex align-items-center text-secondary">
                    <small><strong>Gia Minh</strong></small>
                    <small className="ms-2">17 Thg 03 2025</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-5 d-flex flex-column justify-content-between">
              {["PNJ ra mắt thương hiệu trang sức dành riêng cho Quý Ông: Mancode by PNJ",
                "EVA Air giữ chân hành khách cùng dịch vụ tận tâm và an toàn bay tối ưu",
                "Chagee gia nhập thị trường Việt Nam: Tiếp tục chiến lược “theo đuổi” Starbucks, biến..."].map((item, index) => (
                  <div key={index} className="card border-0 flex-row align-items-center mb-2">
                    <img src={placeholder} alt={`brand-small-${index}`} className="rounded" style={{width: '100px', height: '70px', objectFit: 'cover'}}/>
                    <div className="card-body p-0 ps-3">
                      <p className="card-title fw-bold small mb-0">{item}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Hot News Right Column */}
        <div className="col-md-4 hot-week-section">
          <h4 className="section-title">Bài hot trong tuần</h4>
          <hr className="title-hr"/>
          {[
            { rank: '#1', title: '[Chuyện Hậu Trường] Khi “vùng đất địa linh nhân kiệt” Bắc Ninh được kể qua lăng kính...', author: 'Kim Yến', date: '17 Thg 03 2025' },
            { rank: '#2', title: 'Kích thước ảnh chuẩn Facebook mới nhất năm 2025', author: 'Kim Yến', date: '12 Thg 03 2025' },
            { rank: '#3', title: 'Giải mã tâm lý tiêu dùng đằng sau xu hướng "Little Treat": Vì sao Gen Z sẵn sàng chi tiêu...', author: 'Diệu Anh', date: '13 Thg 03 2025' },
            { rank: '#4', title: 'Sự trở lại của Diet Coke: Hiệu ứng của Dua Lipa và xu hướng y2k đang thổi bùng sản...', author: 'Diệu Anh', date: '12 Thg 03 2025' },
            { rank: '#5', title: 'Người dùng ngày càng không thích xem quảng cáo: Cách Facebook, Coca-Cola, Red...', author: 'Như Quỳnh', date: '14 Thg 03 2025' }
          ].map((item, index) => (
            <div className="hot-item d-flex mb-3 align-items-start" key={index}>
              <div className="hot-rank fw-bold">{item.rank}</div>
              <div>
                <a href="#" className="fw-bold small text-dark">{item.title}</a>
                <p className="text-secondary small">{item.author} • {item.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}

export default BrandsSection;
