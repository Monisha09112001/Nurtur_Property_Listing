import React from "react";
import { Card, Typography, Input, Button } from "antd";
import { useFormik } from "formik";
import * as Yup from "yup";
import "./Login.css";
import { useNavigate } from "react-router-dom";

const { Title } = Typography;

const validationSchema = Yup.object().shape({
  username: Yup.string().required("Username is required"),
  password: Yup.string().required("Password is required"),
});

const Login = () => {
  const navigate = useNavigate();
  const { values, errors, touched, handleSubmit, handleChange, handleBlur } =
    useFormik({
      initialValues: {
        username: "Admin",
        password: "12345",
      },
      validationSchema: validationSchema,
      onSubmit: (values) => {
        console.log("Form values:", values);

        handleLogin();
        // Redirect or save auth state here
      },
    });

  console.log(errors, values);

  const handleLogin = () => {
    if (values.username && values.password) {
      localStorage.setItem("token", "userhaslogged");
      navigate("/searchresult");
    }
  };

  return (
    <div className="login-container">
      <Card className="login-card">
        <Title level={2} style={{ textAlign: "center" }}>
          Welcome
        </Title>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label>Username<span style={{color:"red"}}>*</span></label>
            <Input
              name="username"
              placeholder="Enter your username"
              value={values.username}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.username && errors.username && (
              <div className="error">{errors.username}</div>
            )}
          </div>

          <div style={{ marginBottom: 16 }}>
            <label>Password<span style={{color:"red"}}>*</span></label>
            <Input.Password
              name="password"
              placeholder="Enter your password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.password && errors.password && (
              <div className="error">{errors.password}</div>
            )}
          </div>

          <Button type="primary" block onClick={handleSubmit}>
            Log In
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default Login;
