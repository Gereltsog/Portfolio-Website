import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Сайн байна уу! Намайг</h2>
            <h1>
              ГЭРЭЛЦОГ
              <br />
              <span>ТОГТУУРБАЯР</span>
               <h2>гэдэг</h2>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Би бол</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Программ</div>
              <div className="landing-h2-2">Хангамжийн</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Инженер</div>
              <div className="landing-h2-info-1">Хөгжүүлэгч</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
