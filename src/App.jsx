import "./App.css";
import { useState } from "react";
import { GeneralInformation } from "./components/GeneralInformation";
import { EducationalExperience } from "./components/EducationalExperience";
import { PracticalExperience } from "./components/PracticalExperience";
import { CV } from "./components/CV";
function App() {
  const [isSubmit, setIsSubmit] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const [schoolName, setSchoolName] = useState("");
  const [fieldOfStudy, setFieldOfStudy] = useState("");
  const [graduateDate, setGraduateDate] = useState(new Date());

  const [companyName, setCompanyName] = useState("");
  const [positionTitle, setPositionTitle] = useState("");
  const [mainResponsibility, setMainResponsibility] = useState("");
  const [pStartDate, setPStartDate] = useState(new Date());
  const [pEndDate, setPEndDate] = useState(new Date());
  function handleNameChange(e) {
    setName(e.target.value);
  }

  function handleEmailChange(e) {
    setEmail(e.target.value);
  }

  function handlePhoneNumberChange(e) {
    setPhoneNumber(e.target.value);
  }

  function handleSchoolNameChange(e) {
    setSchoolName(e.target.value);
  }

  function handleFieldOfStudyChange(e) {
    setFieldOfStudy(e.target.value);
  }

  function handleGraduateDateChange(e) {
    setGraduateDate(e.target.value);
  }

  function handlePStartDateChange(e) {
    setPStartDate(e.target.value);
  }
  function handlePEndDateChange(e) {
    setPEndDate(e.target.value);
  }
  function handleCompanyNameChange(e) {
    setCompanyName(e.target.value);
  }

  function handlePositionTitleChange(e) {
    setPositionTitle(e.target.value);
  }

  function handleMainResponsibilityChange(e) {
    setMainResponsibility(e.target.value);
  }
  const handleSubmit = (e) => {
    const formElement = e.target;
    const isValid = formElement.checkValidity();
    if (isValid) {
      setIsSubmit(true);
    }
  };

  return (
    <>
      {isSubmit ? (
        <>
          <CV
            name={name}
            email={email}
            tel={phoneNumber}
            pStartDate={pStartDate}
            pEndDate={pEndDate}
            position={positionTitle}
            company={companyName}
            mainResponsibility={mainResponsibility}
            graduateDate={graduateDate}
            schoolName={schoolName}
            fieldOfStudy={fieldOfStudy}
          />
        </>
      ) : (
        <>
          <div className="header">
            <h1>CV Application</h1>
          </div>
          <form className="cv-form" onSubmit={handleSubmit}>
            <GeneralInformation
              name={name}
              email={email}
              phoneNumber={phoneNumber}
              handleNameChange={handleNameChange}
              handleEmailChange={handleEmailChange}
              handlePhoneNumberChange={handlePhoneNumberChange}
            />
            <EducationalExperience
              schoolName={schoolName}
              fieldOfStudy={fieldOfStudy}
              startDate={graduateDate}
              graduateDate={graduateDate}
              handleSchoolNameChange={handleSchoolNameChange}
              handleFieldOfStudyChange={handleFieldOfStudyChange}
              handleGraduateDateChange={handleGraduateDateChange}
            />
            <PracticalExperience
              companyName={companyName}
              positionTitle={positionTitle}
              startDate={pStartDate}
              endDate={pEndDate}
              mainResponsibility={mainResponsibility}
              handleStartDateChange={handlePStartDateChange}
              handleEndDateChange={handlePEndDateChange}
              handleCompanyNameChange={handleCompanyNameChange}
              handlePositionTitleChange={handlePositionTitleChange}
              handleMainResponsibilityChange={handleMainResponsibilityChange}
            />
            <div className="buttons">
              <button type="submit">Submit</button>
            </div>
          </form>
        </>
      )}

      <div className="buttons">
        {isSubmit ? (
          <button onClick={() => setIsSubmit(false)}>Edit</button>
        ) : (
          ""
        )}
      </div>
    </>
  );
}

export default App;
