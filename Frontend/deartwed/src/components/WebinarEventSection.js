import React, { useState, useRef } from 'react';
import '../styles/WebinarEventSection.css';
import placeholder from '../image/logo1.png'; // Thay bằng hình ảnh thực tế
import { FaChevronRight, FaChevronLeft } from 'react-icons/fa';

function WebinarEventSection() {
  const [activeTab, setActiveTab] = useState('Webinar');
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
  };

  const tabItems = {
    "Webinar": [
      { title: 'Sự kiện “The Master Channel – Season 6: Scaling Customer Growth with Performance…', author: 'The Master Channel', date: '04 Thg 03 2025' },
      { title: 'Ngày 26/3/2025, sự kiện “The Master Channel – Season 6: Scaling Customer Growth with...', author: 'The Master Channel', date: '04 Thg 03 2025' },
    ],
    "Event": [
      { title: 'VNPR Awards 2025: Tôn vinh sự sáng tạo và trách nhiệm xã hội trong Ngành Quan hệ...', author: 'VNPR', date: '14 Thg 01 2025' },
      { title: 'Giải thưởng Quan hệ Công chúng và Truyền Thông Xuất Sắc Việt Nam năm 2025...', author: 'VNPR', date: '14 Thg 01 2025' },
    ]
  };

  return (
    <div className="container my-4 webinar-event-section">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="section-title">Webinar | Event</h4>
        <a href="#" className="see-all">Tất cả <FaChevronRight /></a>
      </div>
      <hr className="title-hr" />

      <div className="position-relative">
        <button className="scroll-btn left" onClick={scrollLeft}>
          <FaChevronLeft />
        </button>

        <div className="row flex-nowrap overflow-hidden" ref={scrollRef}>
          {tabItems[activeTab].map((item, index) => (
            <div key={index} className="col-md-4 webinar-event-item flex-shrink-0">
              <div className="card border-0">
                <img src={placeholder} className="card-img-top rounded" alt={`webinar-event-${index}`} />
                <div className="card-body px-0 pt-3">
                  <h5 className="card-title fw-bold">{item.title}</h5>
                  <small className="text-secondary">{item.author}</small>
                  <p className="text-muted">{item.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="scroll-btn right" onClick={scrollRight}>
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}

export default WebinarEventSection;
