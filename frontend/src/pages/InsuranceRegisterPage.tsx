import { useState } from "react";
import { Link } from "react-router-dom";

export default function InsuranceRegisterPage() {
  const [form, setForm] = useState({
    companyName: "",
    email: "",
    phone: "",
    registrationId: "",
    state: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    console.log(form);
    alert("Insurance registration submitted (backend link pending)");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-xl space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">Insurance Provider Registration</h2>

        <input
          type="text"
          name="companyName"
          placeholder="Company / Health Insurance Provider Name"
          value={form.companyName}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Official Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Support Contact Number"
          value={form.phone}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          name="registrationId"
          placeholder="Insurance Registration ID"
          value={form.registrationId}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <select
          name="state"
          value={form.state}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        >
          <option value="">Select HQ State</option>
          <option value="CA">California</option>
          <option value="NY">New York</option>
          <option value="TX">Texas</option>
          <option value="FL">Florida</option>
          <option value="IL">Illinois</option>
          {/* Full list to be added later */}
        </select>

        <input
          type="text"
          name="address"
          placeholder="Full HQ Address"
          value={form.address}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <div className="flex items-center gap-2">
          <input type="checkbox" required />
          <p className="text-sm">
            I confirm that this organization is legally authorized to provide insurance services.
          </p>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700"
        >
          Create Insurance Account
        </button>

        <p className="text-center text-sm">
          Already registered?{" "}
          <Link to="/login" className="text-blue-600 underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
