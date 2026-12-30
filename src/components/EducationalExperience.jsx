export function EducationalExperience({
  schoolName,
  fieldOfStudy,
  graduateDate,
  handleSchoolNameChange,
  handleFieldOfStudyChange,
  handleGraduateDateChange,
}) {
  return (
    <div className="education-fields">
      <h2 className="section-header">Education Experience</h2>

      <div className="form-row">
        <label htmlFor="schoolName">School Name</label>
        <input
          type="text"
          name="schoolName"
          id="schoolName"
          value={schoolName}
          onChange={handleSchoolNameChange}
        />
      </div>
      <div className="form-row">
        <label htmlFor="fieldOfStudy">Field of Study</label>
        <input
          type="text"
          name="fieldOfStudy"
          id="fieldOfStudy"
          value={fieldOfStudy}
          onChange={handleFieldOfStudyChange}
        />
      </div>

      <div className="form-row">
        <label htmlFor="graduateDate">Graduated Date</label>
        <input
          type="date"
          name="graduateDate"
          id="graduateDate"
          value={graduateDate}
          onChange={handleGraduateDateChange}
        />
      </div>
    </div>
  );
}
