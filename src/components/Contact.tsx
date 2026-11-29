import { MdArrowOutward, MdCopyright } from "react-icons/md";
import { profile } from "../data/profile";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href={`mailto:${profile.email}`} data-cursor="disable">
                {profile.email}
              </a>
            </p>
            <h4>Location</h4>
            <p>{profile.location}</p>
          </div>
          <div className="contact-box">
            <h4>Links</h4>
            {[
              ["GitHub", profile.github],
              ["Certification Hub", profile.hub],
              ["Certification Hub Source", profile.hubSource],
              ["Research Paper", profile.paper],
            ].map(([label, url]) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                {label} <MdArrowOutward />
              </a>
            ))}
          </div>
          <div className="contact-box">
            <h2>
              Portfolio of <span>Tai Huu Nguyen</span>
              <br /> Site by <a href="https://github.com/MoncyDev/Portfolio-Website">Moncy Yohannan</a>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
