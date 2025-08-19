import React from 'react';
import '../styles/CreativeCampaign.css';
import placeholder from '../image/logo1.png';
import { FaChevronRight } from 'react-icons/fa';

function CreativeCampaign() {
  return (
    <div className="container my-4 creative-campaign">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="section-title">Creative Campaign</h4>
        <a href="#" className="see-all">Tất cả <FaChevronRight /></a>
      </div>
      <hr className="title-hr"/>
      <div className="row">
        {[
          {tag:"EDITOR'S PICKS", title:"4 chiến dịch nổi bật tuần qua: Nghệ sĩ Trấn Thành hoá thân…", author:"Bởi Kim Yến"},
          {tag:"CREATIVE CAMPAIGN", title:"Home Credit: Biến rào cản tài chính thành món quà “Vô giá”", author:"Bởi Mỹ Tăng"},
          {tag:"EDITOR'S PICKS", title:"Cây “biết nói chuyện” đầu tiên trên thế giới: Dùng trí tuệ nhân…", author:"Bởi Kim Yến"}
        ].map((item,index)=>(
          <div key={index} className="col-md-4 campaign-item">
            <div className="card border-0">
              <img src={placeholder} className="card-img-top rounded" alt={`campaign-${index}`} />
              <div className="card-body px-0 pt-2">
                <small className="tag-label">{item.tag}</small>
                <h5 className="card-title fw-bold mt-2">{item.title}</h5>
                <small className="text-secondary">{item.author}</small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreativeCampaign;
