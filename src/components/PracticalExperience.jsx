import "react-datepicker/dist/react-datepicker.css";

export function PracticalExperience({
  companyName,
  positionTitle,
  startDate,
  endDate,
  mainResponsibility,
  handleStartDateChange,
  handleEndDateChange,
  handleCompanyNameChange,
  handlePositionTitleChange,
  handleMainResponsibilityChange,
}) {
  return (
    <div className="practical-exp-field">
      <h2 className="section-header">Practical Experience</h2>
      <div className="form-row">
        <label htmlFor="companyName">Company Name</label>
        <input
          type="text"
          name="companyName"
          id="companyName"
          value={companyName}
          onChange={handleCompanyNameChange}
        />
      </div>
      <div className="form-row">
        <label htmlFor="positionTitle">Position Title</label>{" "}
        <input
          type="text"
          name="positionTitle"
          id="positionTitle"
          value={positionTitle}
          onChange={handlePositionTitleChange}
        />
      </div>
      <div className="form-row">
        <label htmlFor="mainResponsibility">Main Responsibility</label>{" "}
        <textarea
          value={mainResponsibility}
          name="mainResponsibility"
          id="mainResponsibility"
          onChange={handleMainResponsibilityChange}
        ></textarea>
        <div className="instructions">
          Describe your responsibility in 500 words or less
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="startDate">Start Date</label>
        <input
          type="date"
          name="startDate"
          id="startDate"
          dateFormat={"dd/MMM/yyyy"}
          selected={startDate}
          onChange={handleStartDateChange}
        />
      </div>
      <div className="form-row">
        <label htmlFor="endDate">End Date</label>
        <input
          type="date"
          name="endDate"
          id="EndDate"
          selected={endDate}
          onChange={handleEndDateChange}
        />
      </div>
    </div>
  );
}
