import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Computer Networks and Data Communications</h4>
                <h5>University of Information Technology · VNU-HCM</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>Studied computer networks and data communications at UIT, VNU-HCM, from September 2022 to June 2026.</p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Cloud &amp; DevOps Intern</h4>
                <h5>Hitachi Digital Services Vietnam</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>Improved Jenkins deployments on Amazon EKS with Ansible, built infrastructure with AWS CloudFormation, and helped troubleshoot workloads across EKS, S3 and CloudFront.</p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>DevOps Engineer</h4>
                <h5>Hitachi Digital Services Vietnam</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>Provisioned Dev and QA environments, redesigned Azure DevOps pipelines, integrated SonarQube with GitLab CI, and built automation scripts for operations.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
