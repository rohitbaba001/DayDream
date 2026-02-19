import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [userType, setUserType] = useState(''); // 'parent' or 'student'

  const [loginData, setLoginData] = useState({
    username: '',
    password: ''
  });

  const [registerData, setRegisterData] = useState({
    parentName: '',
    childrenName: '',
    yourName: '',
    mobileNumber: '',
    standard: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [registerStep, setRegisterStep] = useState('form'); // 'form' | 'otp'
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateLogin = () => {
    const newErrors = {};
    
    if (!loginData.username.trim()) {
      newErrors.username = 'Username is required';
    }
    
    if (!loginData.password) {
      newErrors.password = 'Password is required';
    }
    
    return newErrors;
  };

  const validateRegister = () => {
    const newErrors = {};
    
    if (!userType) {
      newErrors.userType = 'Please select user type';
      return newErrors;
    }

    if (userType === 'parent') {
      if (!registerData.parentName.trim()) {
        newErrors.parentName = 'Parent name is required';
      }
      if (!registerData.childrenName.trim()) {
        newErrors.childrenName = 'Children name is required';
      }
    }

    if (userType === 'student') {
      if (!registerData.yourName.trim()) {
        newErrors.yourName = 'Your name is required';
      }
    }

    if (!registerData.mobileNumber.trim()) {
      newErrors.mobileNumber = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(registerData.mobileNumber)) {
      newErrors.mobileNumber = 'Mobile number must be 10 digits';
    }

    if (!registerData.standard) {
      newErrors.standard = 'Standard is required';
    }

    if (!registerData.password) {
      newErrors.password = 'Password is required';
    } else if (registerData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!registerData.confirmPassword) {
      newErrors.confirmPassword = 'Confirm password is required';
    } else if (registerData.password !== registerData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    return newErrors;
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = validateLogin();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    console.log('Login attempt:', loginData);
    // Redirect to dashboard on successful login
    navigate('/dashboard');
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateRegister();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Simulate sending OTP to parent's mobile number and move to OTP step
    const otp = '1234'; // In real app, this would come from backend
    setGeneratedOtp(otp);
    setRegisterStep('otp');
    setErrors({});
    setEnteredOtp('');
    console.log('Register attempt (details):', { userType, ...registerData });
    console.log('Simulated OTP sent to mobile:', registerData.mobileNumber, 'OTP:', otp);
  };

  const handleOtpChange = (e) => {
    setEnteredOtp(e.target.value);
    if (errors.otp) {
      setErrors(prev => ({
        ...prev,
        otp: ''
      }));
    }
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();

    if (!enteredOtp.trim()) {
      setErrors({ otp: 'Please enter OTP' });
      return;
    }

    if (enteredOtp.trim() !== generatedOtp) {
      setErrors({ otp: 'Invalid OTP. Please try again.' });
      return;
    }

    // OTP verified successfully - first show verified screen with tick
    setOtpVerified(true);
    setErrors({});
  };

  const handleGoToLoginAfterOtp = () => {
    // Reset registration state and show login form again
    setIsRegister(false);
    setRegisterStep('form');
    setUserType('');
    setRegisterData({
      parentName: '',
      childrenName: '',
      yourName: '',
      mobileNumber: '',
      standard: '',
      password: '',
      confirmPassword: ''
    });
    setEnteredOtp('');
    setGeneratedOtp('');
    setOtpVerified(false);
    setErrors({});
  };

  const switchToRegister = () => {
    setIsRegister(true);
    setErrors({});
    setUserType('');
  };

  const switchToLogin = () => {
    setIsRegister(false);
    setErrors({});
    setUserType('');
  };

  return (
    <div className="login-container">
      <div className={`login-card ${isRegister ? 'register-mode' : ''}`}>
        <div className="login-logo">
          <img src="/Vlogo.png" alt="Logo" />
        </div>
        
        {!isRegister ? (
          <>
            <div className="login-header">
              <h2>Welcome Back</h2>
              <p className="text-muted">Please login to your account</p>
            </div>
            
            <form onSubmit={handleLoginSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="username" className="form-label">
                  Username
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                  value={loginData.username}
                  onChange={handleLoginChange}
                  placeholder="Enter your username"
                />
                {errors.username && (
                  <div className="invalid-feedback">{errors.username}</div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                  value={loginData.password}
                  onChange={handleLoginChange}
                  placeholder="Enter your password"
                />
                {errors.password && (
                  <div className="invalid-feedback">{errors.password}</div>
                )}
              </div>

              <button type="submit" className="btn btn-primary btn-login">
                Login
              </button>

              <div className="register-link">
                I don't have account{' '}
                <span onClick={switchToRegister} className="link-text">
                  Register
                </span>
              </div>
            </form>
          </>
        ) : (
          <>
            <div className="login-header">
              {registerStep === 'form' ? (
                <>
                  <h2>Create Account</h2>
                  <p className="text-muted">Please fill in your details</p>
                </>
              ) : (
                <>
                  {!otpVerified ? (
                    <>
                      <h2>Verify Mobile Number</h2>
                      <p className="text-muted">
                        OTP is sent on your parent's mobile number{' '}
                        {registerData.mobileNumber
                          ? `+91-******${registerData.mobileNumber.slice(-4)}`
                          : ''}
                        . Enter OTP to verify mobile number.
                      </p>
                    </>
                  ) : (
                    <>
                      <h2>OTP Verified</h2>
                      <p className="text-muted">Your mobile number has been verified successfully.</p>
                    </>
                  )}
                </>
              )}
            </div>

            {registerStep === 'form' && (
              <form onSubmit={handleRegisterSubmit} className="login-form">
                <div className="user-type-selection">
                  <button
                    type="button"
                    className={`user-type-btn ${userType === 'parent' ? 'active' : ''}`}
                    onClick={() => setUserType('parent')}
                  >
                    I am a Parent
                  </button>
                  <button
                    type="button"
                    className={`user-type-btn ${userType === 'student' ? 'active' : ''}`}
                    onClick={() => setUserType('student')}
                  >
                    I am a Student
                  </button>
                </div>
                {errors.userType && (
                  <div className="invalid-feedback d-block">{errors.userType}</div>
                )}

                {userType && (
                  <div className="form-grid">
                    {userType === 'parent' && (
                      <>
                        <div className="form-group">
                          <label htmlFor="parentName" className="form-label">
                            Parent's Name
                          </label>
                          <input
                            type="text"
                            id="parentName"
                            name="parentName"
                            className={`form-control ${errors.parentName ? 'is-invalid' : ''}`}
                            value={registerData.parentName}
                            onChange={handleRegisterChange}
                            placeholder="Enter parent's name"
                          />
                          {errors.parentName && (
                            <div className="invalid-feedback">{errors.parentName}</div>
                          )}
                        </div>

                        <div className="form-group">
                          <label htmlFor="childrenName" className="form-label">
                            Children's Name
                          </label>
                          <input
                            type="text"
                            id="childrenName"
                            name="childrenName"
                            className={`form-control ${errors.childrenName ? 'is-invalid' : ''}`}
                            value={registerData.childrenName}
                            onChange={handleRegisterChange}
                            placeholder="Enter children's name"
                          />
                          {errors.childrenName && (
                            <div className="invalid-feedback">{errors.childrenName}</div>
                          )}
                        </div>

                        <div className="form-group">
                          <label htmlFor="mobileNumber" className="form-label">
                            Parent's Mobile Number
                          </label>
                          <input
                            type="tel"
                            id="mobileNumber"
                            name="mobileNumber"
                            className={`form-control ${errors.mobileNumber ? 'is-invalid' : ''}`}
                            value={registerData.mobileNumber}
                            onChange={handleRegisterChange}
                            placeholder="Enter mobile number"
                            maxLength="10"
                          />
                          {errors.mobileNumber && (
                            <div className="invalid-feedback">{errors.mobileNumber}</div>
                          )}
                        </div>

                        <div className="form-group">
                          <label htmlFor="standard" className="form-label">
                            Standard
                          </label>
                          <select
                            id="standard"
                            name="standard"
                            className={`form-control ${errors.standard ? 'is-invalid' : ''}`}
                            value={registerData.standard}
                            onChange={handleRegisterChange}
                          >
                            <option value="">Select Standard</option>
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(std => (
                              <option key={std} value={std}>Standard {std}</option>
                            ))}
                          </select>
                          {errors.standard && (
                            <div className="invalid-feedback">{errors.standard}</div>
                          )}
                        </div>
                      </>
                    )}

                    {userType === 'student' && (
                      <>
                        <div className="form-group">
                          <label htmlFor="yourName" className="form-label">
                            Your Name
                          </label>
                          <input
                            type="text"
                            id="yourName"
                            name="yourName"
                            className={`form-control ${errors.yourName ? 'is-invalid' : ''}`}
                            value={registerData.yourName}
                            onChange={handleRegisterChange}
                            placeholder="Enter your name"
                          />
                          {errors.yourName && (
                            <div className="invalid-feedback">{errors.yourName}</div>
                          )}
                        </div>

                        <div className="form-group">
                          <label htmlFor="mobileNumber" className="form-label">
                            Parent's Mobile Number
                          </label>
                          <input
                            type="tel"
                            id="mobileNumber"
                            name="mobileNumber"
                            className={`form-control ${errors.mobileNumber ? 'is-invalid' : ''}`}
                            value={registerData.mobileNumber}
                            onChange={handleRegisterChange}
                            placeholder="Enter parent's mobile number"
                            maxLength="10"
                          />
                          {errors.mobileNumber && (
                            <div className="invalid-feedback">{errors.mobileNumber}</div>
                          )}
                        </div>

                        <div className="form-group">
                          <label htmlFor="standard" className="form-label">
                            Standard
                          </label>
                          <select
                            id="standard"
                            name="standard"
                            className={`form-control ${errors.standard ? 'is-invalid' : ''}`}
                            value={registerData.standard}
                            onChange={handleRegisterChange}
                          >
                            <option value="">Select Standard</option>
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(std => (
                              <option key={std} value={std}>Standard {std}</option>
                            ))}
                          </select>
                          {errors.standard && (
                            <div className="invalid-feedback">{errors.standard}</div>
                          )}
                        </div>
                      </>
                    )}

                    <div className="form-group">
                      <label htmlFor="regPassword" className="form-label">
                        Password
                      </label>
                      <input
                        type="password"
                        id="regPassword"
                        name="password"
                        className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                        value={registerData.password}
                        onChange={handleRegisterChange}
                        placeholder="Enter password"
                      />
                      {errors.password && (
                        <div className="invalid-feedback">{errors.password}</div>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="confirmPassword" className="form-label">
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        id="confirmPassword"
                        name="confirmPassword"
                        className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                        value={registerData.confirmPassword}
                        onChange={handleRegisterChange}
                        placeholder="Confirm password"
                      />
                      {errors.confirmPassword && (
                        <div className="invalid-feedback">{errors.confirmPassword}</div>
                      )}
                    </div>
                  </div>
                )}

                {userType && (
                  <button type="submit" className="btn btn-primary btn-login">
                    Register
                  </button>
                )}

                <div className="register-link">
                  Already have an account?{' '}
                  <span onClick={switchToLogin} className="link-text">
                    Login
                  </span>
                </div>
              </form>
            )}

            {registerStep === 'otp' && (
              <>
                {!otpVerified ? (
                  <form onSubmit={handleOtpSubmit} className="login-form">
                    <div className="form-group">
                      <label htmlFor="otp" className="form-label">
                        Enter OTP
                      </label>
                      <input
                        type="text"
                        id="otp"
                        name="otp"
                        className={`form-control ${errors.otp ? 'is-invalid' : ''}`}
                        value={enteredOtp}
                        onChange={handleOtpChange}
                        placeholder="Enter 4-digit OTP"
                        maxLength="4"
                      />
                      {errors.otp && (
                        <div className="invalid-feedback">{errors.otp}</div>
                      )}
                    </div>

                    <button type="submit" className="btn btn-primary btn-login">
                      Verify OTP
                    </button>

                    <div className="register-link">
                      Entered wrong details?{' '}
                      <span
                        onClick={() => {
                          setRegisterStep('form');
                          setEnteredOtp('');
                          setErrors({});
                        }}
                        className="link-text"
                      >
                        Edit Registration
                      </span>
                    </div>
                  </form>
                ) : (
                  <div className="login-form otp-verified-screen">
                    <h3 className="otp-verified-title">OTP Verified Successfully</h3>
                    <p className="text-muted otp-verified-text">
                      Your parent's mobile number has been verified. You can now login to your account.
                    </p>
                    <button
                      type="button"
                      className="btn btn-primary btn-login"
                      onClick={handleGoToLoginAfterOtp}
                    >
                      Go to Login
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Login;
