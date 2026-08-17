import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    fullName: "",
    dOB: "",
    gender: "",
    nationality: "",
    state: "",
    lGA: "",
    studentID: "",
    password: "",
    email: "",
    phone: "",
    home: "",
    faculty: "",
    department: "",
    programme: "",
    level: "",
    admissionYear: "",
    parentFullName: "",
    relationship: "",
    parentPhone: "",
    parentEmail: "",
    address: "",
    emergency: "",
    emergencyRelationship: "",
    emergencyPhone: "",
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);
    alert("Student registered successfully");

    setFormData({
      fullName: "",
      dOB: "",
      gender: "",
      nationality: "",
      state: "",
      lGA: "",
      studentID: "",
      password: "",
      email: "",
      phone: "",
      home: "",
      faculty: "",
      department: "",
      programme: "",
      level: "",
      admissionYear: "",
      parentFullName: "",
      relationship: "",
      parentPhone: "",
      parentEmail: "",
      address: "",
      emergency: "",
      emergencyRelationship: "",
      emergencyPhone: "",
      terms: false,
    });
  };

  return (
    <>
      <div className="form-container">
        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="form-header">
            <h1>Student Registration Form</h1>
          </div>

          <p>Personal Information</p>
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>

            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="dOB">Date Of Birth</label>
            <input
              type="date"
              id="dOB"
              name="dOB"
              placeholder="00/00/0000"
              value={formData.dOB}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Gender</label>

            <div className="gender-options">
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={formData.gender === "Male"}
                  onChange={handleChange}
                  required
                />
                Male
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={formData.gender === "Female"}
                  onChange={handleChange}
                  required
                />
                Female
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Other"
                  checked={formData.gender === "Other"}
                  onChange={handleChange}
                  required
                />
                Other
              </label>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="nationality">Nationality</label>
            <input
              type="text"
              name="nationality"
              id="nationality"
              placeholder="Enter your Nationality"
              value={formData.nationality}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="state">State Of Origin</label>
            <input
              type="text"
              name="state"
              id="state"
              placeholder="Enter your State of Origin"
              value={formData.state}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="lGA">Local Government Area</label>
            <input
              type="text"
              name="lGA"
              id="lGA"
              placeholder="Enter your local government area"
              value={formData.lGA}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="studentID">Student ID</label>
            <input
              type="number"
              id="studentID"
              name="studentID"
              placeholder="Enter your Student ID"
              value={formData.studentID}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="******"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <p>Contact Information</p>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="+234....."
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="home">Home Address</label>
            <input
              type="text"
              id="home"
              name="home"
              placeholder="Enter your full Home Address"
              value={formData.home}
              onChange={handleChange}
              required
            />
          </div>

          <p>Academic Information</p>
          <div className="form-group">
            <label htmlFor="faculty">Faculty</label>
            <input
              type="text"
              name="faculty"
              id="faculty"
              placeholder="Enter your Faculty"
              value={formData.faculty}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="department">Department</label>
            <input
              type="text"
              name="department"
              id="department"
              placeholder="Enter your Department"
              value={formData.department}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="programme">programme</label>
            <input
              type="text"
              name="programme"
              id="programme"
              placeholder="Enter your Programme"
              value={formData.programme}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="level">Level</label>
            <input
              type="text"
              name="level"
              id="level"
              placeholder="Enter your level"
              value={formData.level}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="admissionYear">Admission Year</label>
            <input
              type="date"
              name="admissionYear"
              id="admissionYear"
              placeholder="2000"
              value={formData.admissionYear}
              onChange={handleChange}
              required
            />
          </div>

          <p>Parent/Guardian Information</p>
          <div className="form-group">
            <label htmlFor="parentFullName">Parent/Guardian Full Name</label>

            <input
              type="text"
              id="parentFullName"
              name="parentFullName"
              placeholder="Enter your Parent/Guardian full name"
              value={formData.parentFullName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="relationship">Relationship to Student</label>

            <input
              type="text"
              id="relationship"
              name="relationship"
              placeholder="Enter your relationship to the student"
              value={formData.relationship}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="parentPhone">Parent/Guardian Phone Number</label>
            <input
              type="tel"
              id="parentPhone"
              name="parentPhone"
              placeholder="+234....."
              value={formData.parentPhone}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="parentEmail">Email Address</label>
            <input
              type="Email"
              id="parentEmail"
              name="parentEmail"
              placeholder="Enter your parent/guardian email address"
              value={formData.parentEmail}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="address">Home Address</label>
            <input
              type="text"
              id="address"
              name="address"
              placeholder="Enter your parent/guardian Home Address"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>

          <p>Emergency Contact</p>
          <div className="form-group">
            <label htmlFor="emergency">Emergency Contact Name</label>
            <input
              type="text"
              name="emergency"
              id="emergency"
              placeholder="Enter Emergency Contact"
              value={formData.emergency}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="emergencyRelationship">
              Relationship with Emergency Contact
            </label>

            <input
              type="text"
              id="emergencyRelationship"
              name="emergencyRelationship"
              placeholder="Enter your relationship with the emeregncy contact"
              value={formData.emergencyRelationship}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="emergencyPhone">Emergency Phone Number</label>
            <input
              type="tel"
              id="emergencyPhone"
              name="emergencyPhone"
              placeholder="+234....."
              value={formData.emergencyPhone}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit">Register</button>
        </form>
      </div>
    </>
  );
}

export default App;
