import React, { useState, useRef } from 'react';
import '../styles/OpinionSection.css';
import placeholder from '../image/logo1.png';
import { FaChevronRight, FaChevronLeft } from 'react-icons/fa';

function OpinionSection() {
  const [activeTab, setActiveTab] = useState('Opinion');
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
  };

  const tabItems = {
    "Opinion": [
      { title:"Bài viết Opinion 1", desc:"Mô tả Opinion 1" },
      { title:"Bài viết Opinion 2", desc:"Mô tả Opinion 2" },
      { title:"Bài viết Opinion 3", desc:"Mô tả Opinion 3" },
      { title:"Bài viết Opinion 4", desc:"Mô tả Opinion 4" },
      { title:"Bài viết Opinion 5", desc:"Mô tả Opinion 5" }
    ],
    "Learning Hub": [
      { title:"Bài viết Learning Hub 1", desc:"Mô tả Learning Hub 1" },
      { title:"Bài viết Learning Hub 2", desc:"Mô tả Learning Hub 2" },
      { title:"Bài viết Learning Hub 3", desc:"Mô tả Learning Hub 3" },
      { title:"Bài viết Learning Hub 4", desc:"Mô tả Learning Hub 4" },
      { title:"Bài viết Learning Hub 5", desc:"Mô tả Learning Hub 5" }
    ],
    "Influencer Marketing": [
      { title:"Bài viết Influencer Marketing 1", desc:"Mô tả Influencer Marketing 1" },
      { title:"Bài viết Influencer Marketing 2", desc:"Mô tả Influencer Marketing 2" },
      { title:"Bài viết Influencer Marketing 3", desc:"Mô tả Influencer Marketing 3" },
      { title:"Bài viết Influencer Marketing 4", desc:"Mô tả Influencer Marketing 4" },
      { title:"Bài viết Influencer Marketing 5", desc:"Mô tả Influencer Marketing 5" }
    ]
  };

  return (
    <div className="container my-4 opinion-section">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="opinion-tabs d-flex">
          {["Opinion", "Learning Hub", "Influencer Marketing"].map((tab)=>(
            <h4
              key={tab}
              className={`section-title ${activeTab === tab ? 'active':'inactive'}`}
              onClick={()=>setActiveTab(tab)}
            >
              {tab}
            </h4>
          ))}
        </div>
        <a href="#" className="see-all">Tất cả <FaChevronRight /></a>
      </div>
      <hr className="title-hr"/>

      <div className="position-relative">
        <button className="scroll-btn left" onClick={scrollLeft}>
          <FaChevronLeft />
        </button>

        <div className="row flex-nowrap overflow-hidden" ref={scrollRef}>
          {tabItems[activeTab].map((item,index)=>(
            <div key={index} className="col-md-4 opinion-item flex-shrink-0">
              <div className="card border-0">
                <img src={placeholder} className="card-img-top rounded" alt={`opinion-${index}`} />
                <div className="card-body px-0 pt-3">
                  <h5 className="card-title fw-bold">{item.title}</h5>
                  <p className="card-text text-secondary">{item.desc}</p>
                  <div className="author-info d-flex align-items-center text-secondary mt-2">
                    <small className="fw-bold">Tác giả</small> 
                  </div>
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

export default OpinionSection;
