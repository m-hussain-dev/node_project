import React from "react";

const UserForm = () => {
  const handleSave = async (e) => {
    e.preventDefault();

    // Collect form values directly
    const form = e.target;
    const formData = {
      firstName: form.firstName.value,
      lastName: form.lastName.value,
      email: form.email.value,
      jobTitle: form.jobTitle.value,
      gender: form.gender.value,
    };

    try {
      const res = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        alert("❌ Error: " + (errorData.message || "Something went wrong"));
        return;
      }

      const data = await res.json();
      alert("✅ User saved successfully!");

      // Clear the form
      form.reset();
      console.log("Saved user:", data);
    } catch (error) {
      alert("❌ Request failed: " + error.message);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto", padding: "20px" }}>
      <h2>Create User</h2>
      <form onSubmit={handleSave}>
        <input type="text" name="firstName" placeholder="First Name" required />
        <br />
        <br />

        <input type="text" name="lastName" placeholder="Last Name" />
        <br />
        <br />

        <input type="email" name="email" placeholder="Email" required />
        <br />
        <br />

        <input type="text" name="jobTitle" placeholder="Job Title" />
        <br />
        <br />

        <select name="gender">
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <br />
        <br />

        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default UserForm;
