import React from "react";
function RegistrationForm() {
  return (
    <div>
      <h2>Registration Page</h2>

      <form>
        <label>Full Name</label>
        <input type="text" placeholder="Enter username" />
        <br /><br />
        <label>Email Address</label>
        <input type="email" placeholder="Enter Email" />
        <br /><br />
        <label>Phone Number</label>
        <input type="tel" placeholder="Enter Phone No" />
        <br /><br />

        <label>Password:</label>
        <input type="password" placeholder="Enter password" />
        <br /><br />
        <label>Confirm Password:</label>
        <input type="password" placeholder="Enter Confirm password" />
        <br /><br />
        <label>Gender:</label>
        <input type="radio" name="gender"/> Male
        <input type="radio" name="gender"/> Female
        <input type="radio" name="gender"/> Other
        <br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default RegistrationForm;