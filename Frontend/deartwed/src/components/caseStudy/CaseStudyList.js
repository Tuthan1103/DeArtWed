import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/caseStudy/CaseStudyList.css';
import { getAllNews } from '../../api/newsApi';

function CaseStudyList() {
  const [caseStudies, setCaseStudies] = useState([]);

  useEffect(() => {
    const loadCaseStudies = async () => {
      try {
        const res = await getAllNews();
        setCaseStudies(res.data);
      } catch (error) {
        console.error("Error fetching case studies:", error);
      }
    };

    loadCaseStudies();
  }, []);

  return (
    <div className="container my-5">
      <h2 className="fw-bold mb-4">Tất cả Case Study</h2>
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
                 <Link to={`/case-study/${item.id}`}>{item.title}</Link>
                )}
                </h5>
                <small className="text-secondary">Bởi De Art Creative</small>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Link to="/" className="btn btn-outline-primary mt-4">← Trang chủ</Link>
    </div>
  );
}

export default CaseStudyList;
