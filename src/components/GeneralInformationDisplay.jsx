export function GeneralInformationDisplay({ name, email, phoneNumber }) {
  return (
    <section>
      <h3>{name}</h3>
      <h3>Contact Info</h3>
      <ul>
        <li>
          <span>{email}</span>
        </li>
        <li>
          <span>+855 {phoneNumber}</span>
        </li>
      </ul>
    </section>
  );
}
