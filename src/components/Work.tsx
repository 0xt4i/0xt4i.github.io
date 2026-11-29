import "./styles/Work.css";
import { profile } from "../data/profile";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    title: "Certification Hub",
    category: "Certification Study Platform",
    details: "Study for SAA-C03, CCDV-F and CCAR-F with a bilingual question bank, practice exams, study material and labs.",
    link: profile.hub,
    linkLabel: "Open Certification Hub",
    source: profile.hubSource,
  },
  {
    title: "Microservices on AWS EKS",
    category: "Personal Project",
    details: "CloudFormation, Helm and GitHub Actions for infrastructure and delivery. Trivy scans, ECR images and CloudWatch monitoring.",
  },
  {
    title: "Adaptive Microservices",
    category: "IEEE GTSD 2026 · Co-authored Paper",
    details: "Reinforcement learning for scheduling and large language models for workflow orchestration on Kubernetes.",
    link: profile.paper,
    linkLabel: "Read the research paper",
  },
  {
    title: "Azure DevOps Pipelines",
    category: "Hitachi Digital Services Vietnam",
    details: "Redesigned YAML pipelines for containerized Java applications using Azure Container Registry, App Service and Key Vault.",
  },
  {
    title: "CI/CD Security Scanning",
    category: "Hitachi Digital Services Vietnam",
    details: "Integrated SonarQube with GitLab CI to automate code quality and security checks.",
  },
  {
    title: "Jenkins Delivery on EKS",
    category: "Hitachi Digital Services Vietnam",
    details: "Improved Jenkins pipelines for microservices on Amazon EKS using Ansible and AWS CloudFormation.",
  },
];

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.title}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.details}</p>
                {project.link && (
                  <p>
                    <a href={project.link} data-cursor="disable">{project.linkLabel}</a>
                    {project.source && (
                      <> / <a href={project.source} data-cursor="disable">View source</a></>
                    )}
                  </p>
                )}
              </div>
              <WorkImage
                image="/images/placeholder.webp"
                alt=""
                link={project.link}
                label={project.linkLabel}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
