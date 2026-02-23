import React from "react";
import { useFormik } from "formik";

function App() {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validate: (values) => {
      const errors = {};

     
      if (!values.email) {
        errors.email = "field required";
      } else if (
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
      ) {
        errors.email = "username should be an email";
      }

      
      if (!values.password) {
        errors.password = "field required";
      }

      return errors;
    },

    onSubmit: () => {
      alert("Login Successful");
    },
  });

  return (
    <div style={{ padding: "20px" }}>
      <h3>The app is ready! You can proceed with the task instructions.</h3>

      <form onSubmit={formik.handleSubmit}>
       
        <label>Email</label><br />
        <input
          type="text"
          id="emailField"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        <div id="emailError" style={{ color: "red" }}>
          {formik.touched.email && formik.errors.email}
        </div>

        <br />

       
        <label>Password</label><br />
        <input
          type="password"
          id="pswField"
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        <div id="pswError" style={{ color: "red" }}>
          {formik.touched.password && formik.errors.password}
        </div>

        <br />

        <button type="submit" id="submitBtn">
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;
