/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Applogo } from "../../../Routes/ImagePath";
import { Controller, useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup/dist/yup.js";
import { useDispatch } from "react-redux";
import { login } from "../../../user";
import { resetFunctionwithlogin } from "../../../components/ResetFunction";
import axios from "axios";
// import { login } from "../../../user";

const validationSchema = Yup.object().shape({

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .max(20, "Password must be at most 20 characters")
    .required("Password is required"),
});

const Login = () => {
  const details = localStorage.getItem("loginDetails");

  const loginData = JSON.parse(details);

  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [emailError, setEmailError] = useState(false);

  function refreshPage() {
    window.location.reload(false);
  }
  const onSubmit = async (data) => {
    try {
      const response = await axios.post(`${process.env.REACT_APP_BACKEND_API}/user/login/`, {
        password: data.password,
        username: data.userName,
      });

      if (response?.data?.user_id) {
        dispatch(login(response.data));
        localStorage.setItem("credencial", JSON.stringify(response.data));
        navigate("/admin-dashboard");
      } else {
        setEmailError(true);
        navigate("/");
      }
    } catch (error) {
      console.error("Login Error:", error);
      setEmailError(true);
    }
  };


  const [eye, seteye] = useState(true);

  const onEyeClick = () => {
    seteye(!eye);
  };

  return (
    <div className="account-page">
      <div className="main-wrapper">
        <div className="account-content">
          <Link to="/job-list" className="btn btn-primary apply-btn">
            Apply Job
          </Link>
          <div className="container">
            {/* Account Logo */}
            <div className="account-logo">
              <Link to="/admin-dashboard">
                <img src={Applogo} alt="Dreamguy's Technologies" />
              </Link>
            </div>
            {/* /Account Logo */}
            <div className="account-box">
              <div className="account-wrapper">
                <h3 className="account-title">Login</h3>
                <p className="account-subtitle">Access to our dashboard</p>
                {/* Account Form */}
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="input-block mb-3">
                    <label className="col-form-label">User Name</label>
                    <Controller
                      name="userName"
                      control={control}
                      render={({ field }) => (
                        <input
                          className={`form-control ${
                            errors?.userName ? "error-input" : ""
                          }`}
                          type="text"
                          {...field}
                          autoComplete="off"
                        />
                      )}
                    />
                    <span className="text-danger">
                      {errors?.userName?.message}
                    </span>
                  </div>



                  <div className="input-block mb-4">
                    <div className="row">
                      <div className="col">
                        <label className="col-form-label">Password</label>
                      </div>
                      <div className="col-auto">
                        <Link className="text-muted" to="/forgot-password">
                          Forgot password?
                        </Link>
                      </div>
                    </div>
                    <div style={{ position: "relative" }}>
                      <Controller
                        name="password"
                        control={control}
                        render={({ field }) => (
                          <input
                            className={`form-control ${
                              errors?.password ? "error-input" : ""
                            }`}
                            type={eye ? "password" : "text"}
                            {...field}
                          />
                        )}
                      />
                      <span
                        style={{
                          position: "absolute",
                          right: "5%",
                          top: "30%",
                        }}
                        onClick={onEyeClick}
                        className={`fa-solid ${
                          eye ? "fa-eye-slash" : "fa-eye"
                        } `}
                      />
                    </div>
                    <span className="text-danger">
                      {errors.password?.message}
                    </span>
                  </div>

                  <div className="input-block text-center">
                    <button className="btn btn-primary account-btn" type="submit">
                      Login
                    </button>
                  </div>
                </form>
                <div className="account-footer">
                  <p>
                    Don't have an account yet? <Link to="/register">Register</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
