import React from 'react';
import '../styles/HomeLayout.css';
import logo from '../image/logo1.png';

function HomeLayout() {
  return (
    <div className="container my-4">
      <div className="row">
        {/* Cột bên trái (8/12) */}
        <div className="col-md-8 left-block">
          <h4 className="mb-3">Bài Viết</h4>
          <div className="left-grid">
            {/* Bài #1: Gộp cột 1-2, hàng 1 với ảnh full khung và text overlay */}
            <div className="item1 position-relative card h-100">
              <img
                src={logo}
                alt="Bài 1"
                className="item1-img"
              />
              <div className="item1-overlay">
                <a href="/article-1">
                  <h5>Bài 1 (gộp cột 1-2)</h5>
                </a>
                <p>Tiêu đề được overlay trên ảnh, ảnh phủ kín khung.</p>
              </div>
            </div>

            {/* Bài #2: Cột 3, hàng 1 */}
            <div className="item2 card h-100 p-3">
              <img
                src={logo}
                alt="Bài 2"
                style={{ width: '60px', margin: '0 auto', display: 'block' }}
              />
              <a href="/article-2">
                <h5 className="mt-3">Bài 2 (cột 3)</h5>
              </a>
              <p>Bài nhỏ nằm ở cột 3, hàng 1.</p>
            </div>

            {/* Hàng 2: 3 bài nhỏ (Bài 3, 4, 5) */}
            <div className="item3 card h-100 p-3">
              <img
                src={logo}
                alt="Bài 3"
                style={{ width: '60px', margin: '0 auto', display: 'block' }}
              />
              <a href="/article-3">
                <h5 className="mt-3">Bài 3 (cột 1, hàng 2)</h5>
              </a>
              <p>Nội dung bài 3...</p>
            </div>
            <div className="item4 card h-100 p-3">
              <img
                src={logo}
                alt="Bài 4"
                style={{ width: '60px', margin: '0 auto', display: 'block' }}
              />
              <a href="/article-4">
                <h5 className="mt-3">Bài 4 (cột 2, hàng 2)</h5>
              </a>
              <p>Nội dung bài 4...</p>
            </div>
            <div className="item5 card h-100 p-3">
              <img
                src={logo}
                alt="Bài 5"
                style={{ width: '60px', margin: '0 auto', display: 'block' }}
              />
              <a href="/article-5">
                <h5 className="mt-3">Bài 5 (cột 3, hàng 2)</h5>
              </a>
              <p>Nội dung bài 5...</p>
            </div>
          </div>
        </div>

        {/* Cột bên phải (4/12) - Editor’s Picks */}
        <div className="col-md-4 right-block">
          <h5 className="mb-2">Editor's Picks</h5>
          <hr className="mb-3" />
          <div className="d-flex mb-3">
            <img
              src={logo}
              alt="Logo Pick 1"
              style={{ width: '50px', height: '50px' }}
              className="rounded me-2"
            />
            <div>
              <a href="/pick-1">
                <h6 className="mb-1">4 chiến dịch nổi bật tuần qua</h6>
              </a>
              <p className="mb-0">
                <small>Như Quỳnh • 13 Thg 03 2025</small>
              </p>
            </div>
          </div>
          <div className="d-flex mb-3">
            <img
              src={logo}
              alt="Logo Pick 2"
              style={{ width: '50px', height: '50px' }}
              className="rounded me-2"
            />
            <div>
              <a href="/pick-2">
                <h6 className="mb-1">Bắc Ninh: MV Hậu Trường</h6>
              </a>
              <p className="mb-0">
                <small>Diệu Anh • 18 Thg 03 2025</small>
              </p>
            </div>
          </div>
          <div className="d-flex mb-3">
            <img
              src={logo}
              alt="Logo Pick 3"
              style={{ width: '50px', height: '50px' }}
              className="rounded me-2"
            />
            <div>
              <a href="/pick-3">
                <h6 className="mb-1">Tiếp thị dựa vào hoài niệm</h6>
              </a>
              <p className="mb-0">
                <small>EloQ Communications • 12 Thg 03 2025</small>
              </p>
            </div>
          </div>
          <div className="d-flex mb-3">
            <img
              src={logo}
              alt="Logo Pick 4"
              style={{ width: '50px', height: '50px' }}
              className="rounded me-2"
            />
            <div>
              <a href="/pick-4">
                <h6 className="mb-1">Creative Agency MONQ</h6>
              </a>
              <p className="mb-0">
                <small>Hoàng My • 03 Thg 01 2025</small>
              </p>
            </div>
          </div>
          <div className="d-flex mb-3">
            <img
              src={logo}
              alt="Logo Pick 5"
              style={{ width: '50px', height: '50px' }}
              className="rounded me-2"
            />
            <div>
              <a href="/pick-5">
                <h6 className="mb-1">First Event 2025</h6>
              </a>
              <p className="mb-0">
                <small>UAN Marketing • 16 Thg 12 2024</small>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeLayout;
