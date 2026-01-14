import "./LandingPage.css";

const LandingPage = () => {
  return (
    <div className="container">
      <div className="hero-content">
        <h1 className="hero-title">
          Unify Every Part Of Your <span className="highlight">HR Process</span>{" "}
          In One Platform
        </h1>
        <p className="hero-subtitle">
          A Modern HR Solution Designed To Save Time, Reduce Complexity, And
          Empower Your People.
        </p>
        <div className="hero-actions">
          <button className="btn-cta">Start Free Trial</button>
          <button className="btn-demo">Try Demo</button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
