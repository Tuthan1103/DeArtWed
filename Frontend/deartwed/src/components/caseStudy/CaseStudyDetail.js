import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getNewsById } from "../../api/newsApi"; // <-- bạn cần có API này

import "../../styles/caseStudy/CaseStudyDetail.css";

function CaseStudyDetail() {
  const { id } = useParams();
  const [caseStudy, setCaseStudy] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getNewsById(id);
        setCaseStudy(res.data);
      } catch (err) {
        console.error("Lỗi tải bài viết chi tiết:", err);
      }
    };

    fetchData();
  }, [id]);

  if (!caseStudy) return <div>Không tìm thấy bài viết.</div>;

  return (
    <div className="case-study-detail-container container my-5">
      <h2>{caseStudy.title}</h2>
      <p className="text-muted">Bởi De Art Creative</p>

      <div className="case-study-content">
        <img
          src={`http://localhost:8080/${caseStudy.thumbnailPath}`}
          alt="Ảnh bìa"
          className="img-fluid rounded"
        />

        <p>{caseStudy.description}</p>

        {/* Nhúng file PDF/Word nếu có */}
              <iframe
        src={`http://localhost:8080/uploads/${caseStudy.filePath}`}
        width="100%"
        height="800px"
        style={{ border: "none" }}
      />
      </div>
    </div>
  );
}

export default CaseStudyDetail;
