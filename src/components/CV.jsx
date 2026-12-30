import "../styles/cv_style.css";
import { format } from "date-fns";
import { FaEnvelope, FaPhoneSquareAlt } from "react-icons/fa";
export function CV({
  name,
  email,
  tel,
  pStartDate,
  pEndDate,
  position,
  company,
  mainResponsibility,
  graduateDate,
  schoolName,
  fieldOfStudy,
}) {
  const [firstName, lastName] = name.split(" ");

  return (
    <>
      <div className="cv">
        <section className="cv-header">
          <span className="name">
            {firstName} {lastName}
          </span>
        </section>
        <section className="contact">
          <a href={"mailto:" + email}>
            <FaEnvelope />

            <span>{email}</span>
          </a>
          <a className="phoneNumber" href={tel}>
            <FaPhoneSquareAlt />
            <span>{tel}</span>
          </a>
        </section>
        <h1>Experience</h1>
        <section className="experience" class="section-large">
          <div className="experience-year">
            {format(pStartDate, "dd/MMM/yyyy")} -{" "}
            {format(pEndDate, "dd/MMM/yyyy")}
          </div>
          <div>
            <span className="experience-position">{position}</span>
            <br />
            <span className="experience-company">{company}</span>
            <br />
            {mainResponsibility}
          </div>
        </section>
        <section className="education two-sections">
          <div>
            <h1>Education</h1>
            <section className="section-small">
              <div className="education-year">
                {format(graduateDate, "dd/MMM/yyyy")}
              </div>
              <div>
                <span className="education-detail">{fieldOfStudy}</span>
                <br />
                <span className="education-org">{schoolName} </span>
                <br />
              </div>
            </section>
          </div>
        </section>
      </div>
    </>
  );
}
