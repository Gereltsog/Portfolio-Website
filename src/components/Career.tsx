import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Миний замнал <span>&</span>
          <br /> туршлага
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>ХӨГЖҮҮЛЭГЧ</h4>
                <h5>БИГ АЙ ЭС ЭМ ГРУПП</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Бодит төсөл дээр ажилласан.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Албан тушаал</h4>
                <h5>Байгууллагын нэр</h5>
              </div>
              <h3>20XX</h3>
            </div>
            <p>
              Энд өөрийн ажлын туршлага, гүйцэтгэсэн үүрэг болон гаргасан
              амжилтынхаа талаар бичнэ.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Программ хангамжийн инженер</h4>
                <h5>Одоогийн ажил</h5>
              </div>
              <h3>ОДОО</h3>
            </div>
            <p>
              Шинэ технологи тасралтгүй судалж, чанартай программ хангамж
              бүтээхээр ажиллаж байна.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
