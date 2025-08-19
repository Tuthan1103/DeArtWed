import React from 'react';
import '../styles/AgencySection.css';
import placeholder from '../image/logo1.png'; // thay bằng hình thật
import { FaChevronRight } from 'react-icons/fa';

function AgencySection() {
  return (
    <div className="container my-4 agency-section">
      <div className="row">
        {/* Agency Section */}
        <div className="col-md-8">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="section-title">Agency</h4>
            <a href="#" className="see-all">Tất cả <FaChevronRight/></a>
          </div>
          <hr className="title-hr"/>

          <div className="row">
            {/* Bài lớn bên trái */}
            <div className="col-md-7">
              <div className="card border-0">
                <img src={placeholder} className="card-img-top rounded" alt="agency-large"/>
                <div className="card-body p-0 pt-3">
                  <h5 className="card-title fw-bold">
                    Vero mở rộng trọng tâm trong lĩnh vực khách sạn, phong cách sống và công nghệ mới nổi với các…
                  </h5>
                  <p className="card-text text-secondary">
                    Vero, đơn vị tư vấn truyền thông độc lập hàng đầu tại Đông Nam Á đã công bố tái cơ cấu các đội ngũ chuyên…
                  </p>
                  <div className="author-info d-flex align-items-center text-secondary">
                  </div>
                </div>
              </div>
            </div>

            {/* 3 bài nhỏ bên phải */}
            <div className="col-md-5 d-flex flex-column justify-content-between">
              {[
                "Pencil Creative bổ nhiệm anh Chu Thường vào vị trí Executive Creative Director (ECD)",
                "AnyMind Group bổ nhiệm bà Nguyễn Lan Anh vào vị trí Giám đốc tại Việt Nam",
                "Stagwell (STGW) mua lại ADK GLOBAL nhằm tăng cường tốc độ tăng trưởng cho mạng lưới..."
              ].map((item, index) => (
                <div key={index} className="card border-0 flex-row align-items-center mb-2">
                  <img src={placeholder} alt={`agency-small-${index}`} className="rounded" style={{width: '100px', height: '70px', objectFit: 'cover'}}/>
                  <div className="card-body p-0 ps-3">
                    <p className="card-title fw-bold small mb-0">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Phần tác giả nổi bật bên phải */}
        <div className="col-md-4 featured-authors-section">
          <h4 className="section-title">Tác giả nổi bật</h4>
          <hr className="title-hr"/>
          {[
            { name: 'Kim Yến', position: 'Content Writer | Advertising Vietnam' },
            { name: 'Như Quỳnh', position: 'Content Writer | Advertising Vietnam' },
            { name: 'Diệu Anh', position: 'Content Writer | Advertising Vietnam' },
            { name: 'Mỹ Tăng', position: 'Advertising Vietnam' },
            { name: 'Gia Minh', position: 'Content Creator | Advertising Vietnam' }
          ].map((author, index) => (
            <div className="author-item d-flex align-items-center mb-3" key={index}>
              <img src={placeholder} alt={`author-${index}`} className="rounded-circle me-3" style={{width: '40px', height: '40px', objectFit: 'cover'}}/>
              <div>
                <p className="fw-bold mb-0">{author.name}</p>
                <small className="text-secondary">{author.position}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AgencySection;
