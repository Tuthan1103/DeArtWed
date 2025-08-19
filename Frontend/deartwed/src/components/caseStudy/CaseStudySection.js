import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
// import logo from '../image/logo1.png';
import '../../styles/caseStudy/CaseStudySection.css'
import { getAllNews } from '../../api/newsApi';

function CaseStudySection() {
  const [caseStudies, setCaseStudies] = useState([]);

  useEffect(() => {
    loadCaseStudies();
  }, []);

  const loadCaseStudies = async () => {
    const res = await getAllNews();
    console.log("✅ RES from API:", res.data);
    setCaseStudies(res.data.slice(0, 3)); // Chỉ lấy 3 bài mới nhất
  };

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="section-title">Case Study</h4>
        <Link to="/case-study" className="see-all">Tất cả</Link>
      </div>
      <hr className="title-hr" />

      <div className="row">
        {caseStudies.map((item) => (
          <div key={item.id} className="col-md-4 mb-4">
            <div className="card border-0">
            <img
              src={`http://localhost:8080/${item.thumbnailPath}`}
              alt={`case-study-${item.id}`}
              className="card-img-top rounded"
            />
              <div className="card-body px-0 pt-3">
                <small className="tag-label text-danger fw-bold">CASE STUDY</small>
                <h5 className="card-title fw-bold mt-2">
                {item.id && (
                  <Link to={`/case-study/${item.id}`} className="case-study-link">
                    {item.title}
                  </Link>
                )}
                </h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CaseStudySection;
