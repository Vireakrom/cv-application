export function EducationalExperienceDisplay({
  schoolName,
  fieldOfStudy,
  startDate,
  endDate,
}) {
  return (
    <>
      <section>
        <h3>Educational Experience</h3>
        <ul>
          <li>
            <span>{schoolName}</span>
          </li>
          <li>
            <span>{fieldOfStudy}</span>
          </li>
          <li>
            <span>
              From {startDate} to {endDate}
            </span>
          </li>
        </ul>
      </section>
    </>
  );
}
