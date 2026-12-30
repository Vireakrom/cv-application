export function GeneralInformation({
  name,
  email,
  phoneNumber,
  handleNameChange,
  handleEmailChange,
  handlePhoneNumberChange,
}) {
  return (
    <div className="general-info-field">
      <h2 className="section-header">General Experience</h2>
      <div className="form-row">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          id="name"
          value={name}
          onChange={handleNameChange}
          required
        />
      </div>
      <div className="form-row">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          id="email"
          placeholder="joe@example.com"
          value={email}
          onChange={handleEmailChange}
          required
        />
      </div>
      <div className="form-row">
        <label htmlFor="tel">Phone Number</label>
        <input
          type="tel"
          name="tel"
          id="tel"
          value={phoneNumber}
          onChange={handlePhoneNumberChange}
          required
        />
      </div>
    </div>
  );
}
