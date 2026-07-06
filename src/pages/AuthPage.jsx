import { useState } from 'react';

function AuthPage({ onLogin }) {
  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [otp, setOtp] = useState('');
  const [otpMessage, setOtpMessage] = useState('');
  const [profile, setProfile] = useState({
    name: '',
    branch: '',
    semester: '',
    interests: '',
  });

  const handleRequestOtp = (event) => {
    event.preventDefault();
    if (!email.trim().includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setOtpMessage(`OTP sent to ${email}. Use code 1234.`);
    setStep('otp');
  };

  const handleVerifyOtp = (event) => {
    event.preventDefault();
    if (otp.trim() === '1234') {
      setOtpMessage('');
      setStep('profile');
    } else {
      setOtpMessage('That code is incorrect. Please try 1234.');
    }
  };

  const handleSubmitProfile = (event) => {
    event.preventDefault();
    if (!profile.name.trim() || !profile.branch.trim() || !profile.semester.trim()) {
      setError('Please fill in your name, branch, and semester.');
      return;
    }
    setError('');
    onLogin({
      name: profile.name.trim(),
      email,
      branch: profile.branch.trim(),
      semester: profile.semester.trim(),
      interests: profile.interests.trim(),
    });
  };

  return (
    <div className="page-shell auth-card">
      <div className="section-heading">
        <p className="eyebrow">Welcome to Scholr</p>
        <h1>Scholr</h1>
        <p className="lead">Sign in with your email and unlock a smarter student network.</p>
      </div>

      {step === 'email' && (
        <form className="form-card" onSubmit={handleRequestOtp}>
          {error && <p className="muted">{error}</p>}
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@college.edu"
          />
          <button type="submit" className="btn btn-primary">Send OTP</button>
        </form>
      )}

      {step === 'otp' && (
        <form className="form-card" onSubmit={handleVerifyOtp}>
          <p className="muted">{otpMessage}</p>
          <label htmlFor="otp">Enter OTP</label>
          <input
            id="otp"
            value={otp}
            onChange={(event) => setOtp(event.target.value)}
            placeholder="4-digit code"
          />
          <button type="submit" className="btn btn-primary">Verify OTP</button>
        </form>
      )}

      {step === 'profile' && (
        <form className="form-card" onSubmit={handleSubmitProfile}>
          {error && <p className="muted">{error}</p>}
          <label htmlFor="name">Name</label>
          <input
            id="name"
            value={profile.name}
            onChange={(event) => setProfile({ ...profile, name: event.target.value })}
            placeholder="Your name"
          />
          <label htmlFor="branch">Branch</label>
          <input
            id="branch"
            value={profile.branch}
            onChange={(event) => setProfile({ ...profile, branch: event.target.value })}
            placeholder="Computer Science"
          />
          <label htmlFor="semester">Semester</label>
          <input
            id="semester"
            value={profile.semester}
            onChange={(event) => setProfile({ ...profile, semester: event.target.value })}
            placeholder="3rd Semester"
          />
          <label htmlFor="interests">Interests</label>
          <input
            id="interests"
            value={profile.interests}
            onChange={(event) => setProfile({ ...profile, interests: event.target.value })}
            placeholder="DSA, AI, Gaming"
          />
          <button type="submit" className="btn btn-primary">Continue to Scholr</button>
        </form>
      )}
    </div>
  );
}

export default AuthPage;
