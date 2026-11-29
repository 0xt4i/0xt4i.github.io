import './App.css'

const hubUrl = 'https://0xt4i.github.io/certification-hub/'
const hubSourceUrl = 'https://github.com/0xt4i/certification-hub'
const githubUrl = 'https://github.com/0xt4i'
const studyTracks = ['SAA-C03', 'CCDV-F', 'CCAR-F']

function HubLink({ className }: { className: string }) {
  return (
    <a className={className} href={hubUrl}>
      Mở Certification Hub
    </a>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#noi-dung">Bỏ qua điều hướng</a>

      <header className="site-header">
        <div className="page-width header-inner">
          <a className="wordmark" href="#dau-trang">
            <span className="wordmark-symbol" aria-hidden="true">/</span>
            0xt4i
          </a>
          <nav aria-label="Điều hướng chính">
            <a href="#gioi-thieu">Giới thiệu</a>
            <a href="#du-an">Dự án</a>
            <a href="#lien-he">Liên hệ</a>
          </nav>
          <HubLink className="button button--header" />
        </div>
      </header>

      <main id="noi-dung" tabIndex={-1}>
        <section className="hero page-width" id="dau-trang" aria-labelledby="hero-title" tabIndex={-1}>
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow">Tai Huu Nguyen <span>/</span> 0xt4i</p>
            <h1 id="hero-title" lang="en">
              DevOps <span>Engineer<span className="hero-period">.</span></span>
            </h1>
            <p className="hero-summary">
              Tại Hitachi Digital Services Vietnam, mình xây dựng hạ tầng trên AWS và Azure, tự động hóa triển khai và tích hợp kiểm tra bảo mật vào CI/CD.
            </p>
            <div className="actions">
              <HubLink className="button" />
              <a className="button button--outline" href="#du-an">Xem dự án</a>
            </div>
          </div>

          <figure className="hero-figure">
            <img
              src={`${import.meta.env.BASE_URL}server-aisle.webp`}
              srcSet={`${import.meta.env.BASE_URL}server-aisle-480.webp 480w, ${import.meta.env.BASE_URL}server-aisle.webp 880w`}
              sizes="(max-width: 44rem) 90vw, (max-width: 90rem) 42vw, 36rem"
              width={880}
              height={1100}
              alt=""
              fetchPriority="high"
            />
            <figcaption>
              <span className="figure-location">TP. Hồ Chí Minh, Việt Nam</span>
              <span lang="en">Cloud / CI/CD</span>
            </figcaption>
          </figure>
        </section>

        <section className="projects section-spacing page-width" id="du-an" aria-labelledby="projects-title" tabIndex={-1}>
          <div className="section-heading">
            <h2 id="projects-title">Dự án<span>.</span></h2>
          </div>

          <article className="featured">
            <div className="featured-content">
              <p className="eyebrow featured-eyebrow">Dự án nổi bật</p>
              <h3 lang="en">Certification<br />Hub<span>.</span></h3>
              <p>Nền tảng ôn SAA-C03, CCDV-F và CCAR-F với ngân hàng câu hỏi song ngữ, thi thử, lý thuyết và lab.</p>
              <div className="actions">
                <HubLink className="button button--highlight" />
                <a className="source-link" href={hubSourceUrl}>Xem mã nguồn</a>
              </div>
            </div>

            <div className="study-art" aria-hidden="true">
              <div className="study-interface">
                <div className="study-interface-header">
                  <span className="study-emblem" />
                  <span>Lộ trình ôn tập</span>
                </div>
                <div className="study-tracks">
                  {studyTracks.map((track) => (
                    <div className="study-track" key={track}>
                      <span className="track-dot" />
                      <span>{track}</span>
                      <span className="track-bars" />
                    </div>
                  ))}
                </div>
                <div className="study-interface-footer">
                  <span>Ngân hàng câu hỏi</span>
                  <span>Thi thử</span>
                  <span>Lab</span>
                </div>
              </div>
            </div>
          </article>

          <div className="supporting-work">
            <article className="work-item">
              <p className="eyebrow">Dự án cá nhân</p>
              <h3>Triển khai microservices trên AWS EKS</h3>
              <p>
                Dùng CloudFormation để tái tạo hạ tầng, Helm để đóng gói dịch vụ và GitHub Actions để tự động build, quét image bằng Trivy và triển khai lên EKS.
              </p>
            </article>
            <article className="work-item">
              <p className="eyebrow" lang="en">IEEE GTSD 2026</p>
              <h3>Nghiên cứu điều phối trên Kubernetes</h3>
              <p>
                Đồng tác giả bài báo về lập lịch bằng học tăng cường và điều phối quy trình bằng mô hình ngôn ngữ lớn.
              </p>
              <a className="text-link" href="https://doi.org/10.1109/GTSD70918.2026.11722404">Xem bài báo qua DOI</a>
            </article>
          </div>
        </section>

        <section className="about section-spacing page-width" id="gioi-thieu" aria-labelledby="about-title" tabIndex={-1}>
          <div className="section-heading">
            <h2 id="about-title">Giới thiệu<span>.</span></h2>
          </div>
          <div className="about-grid">
            <div className="about-intro">
              <p className="about-lead">
                Mình là Tai Huu Nguyen, DevOps Engineer tại Hitachi Digital Services Vietnam.
              </p>
              <p>
                Mình tốt nghiệp ngành Mạng máy tính và Truyền thông dữ liệu tại UIT, ĐHQG-HCM và muốn theo đuổi nghiên cứu AI ứng dụng trong bảo mật.
              </p>
              <ul className="tags" aria-label="Công nghệ">
                {['AWS', 'Azure', 'Kubernetes', 'Helm', 'Terraform', 'Jenkins'].map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
            <div className="experience">
              <h3 className="eyebrow">Kinh nghiệm tại Hitachi</h3>
              <ul>
                <li>
                  <p className="experience-date">Từ 03/2026</p>
                  <h4 lang="en">DevOps Engineer</h4>
                  <p>Thiết kế lại pipeline Azure DevOps, quản lý bí mật qua Azure Key Vault và tích hợp SonarQube vào GitLab CI.</p>
                </li>
                <li>
                  <p className="experience-date">08/2025 – 03/2026</p>
                  <h4 lang="en">Cloud &amp; DevOps Intern</h4>
                  <p>Cải tiến Jenkins CD cho microservices trên Amazon EKS và quản lý hạ tầng bằng AWS CloudFormation.</p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="contact section-spacing" id="lien-he" aria-labelledby="contact-title" tabIndex={-1}>
          <div className="page-width contact-inner">
            <h2 id="contact-title">Liên hệ<span>.</span></h2>
            <div className="actions">
              <a className="button button--highlight" href="mailto:huutai.network@gmail.com">Gửi email</a>
              <a className="button button--outline" href={githubUrl}>GitHub / 0xt4i</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <span className="wordmark">0xt4i</span>
          <a className="text-link" href="#dau-trang">Về đầu trang</a>
        </div>
      </footer>
    </>
  )
}

export default App
