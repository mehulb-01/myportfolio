import styled from "styled-components";
import CyberPattern from "@/components/CyberPattern";

const StyledWrapper = styled.div`
  .LinkedinBtn {
    width: 43px;
    height: 43px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    background-color: transparent;
    position: relative;
    border-radius: 7px;
    cursor: pointer;
    transition: all 0.3s;
    transform: translateY(-2px);
  }

  .LinkedinBtn .svgContainer {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: transparent;
    backdrop-filter: blur(4px);
    border-radius: 10px;
    transition: all 0.3s;
    border: 1px solid rgba(156, 156, 156, 0.466);
  }

  .LinkedinBtn .svgContainer svg {
    fill: white;
  }

  .LinkedinBtn .BG {
    position: absolute;
    content: "";
    width: 100%;
    height: 100%;
    background: #0077b5;
    z-index: -1;
    border-radius: 9px;
    pointer-events: none;
    transition: all 0.3s;
  }

  .LinkedinBtn:hover .BG {
    transform: rotate(35deg);
    transform-origin: bottom;
  }

  .LinkedinBtn:hover .svgContainer {
    background-color: rgba(156, 156, 156, 0.466);
  }

  .GmailBtn {
    width: 43px;
    height: 43px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    background-color: transparent;
    position: relative;
    border-radius: 7px;
    cursor: pointer;
    transition: all 0.3s;
    transform: translateY(-2px);
  }

  .GmailBtn .svgContainer {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: transparent;
    backdrop-filter: blur(4px);
    border-radius: 10px;
    transition: all 0.3s;
    border: 1px solid rgba(156, 156, 156, 0.466);
  }

  .GmailBtn .svgContainer svg {
    fill: white;
  }

  .GmailBtn .BG {
    position: absolute;
    content: "";
    width: 100%;
    height: 100%;
    background: #EA4335;
    z-index: -1;
    border-radius: 9px;
    pointer-events: none;
    transition: all 0.3s;
  }

  .GmailBtn:hover .BG {
    transform: rotate(35deg);
    transform-origin: bottom;
  }

  .GmailBtn:hover .svgContainer {
    background-color: rgba(156, 156, 156, 0.466);
  }
`;

const Footer = () => {
  return (
    <footer id="footer" className="relative section-dark py-8 sm:py-12 overflow-hidden">
      <CyberPattern />
      <div className="container max-w-5xl mx-auto px-4">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
          <StyledWrapper>
            <div className="flex items-center gap-2">
              <a href="https://www.linkedin.com/in/mehul-bhattacharji-5895b428b/" target="_blank" rel="noopener noreferrer">
                <button className="LinkedinBtn">
                  <span className="svgContainer">
                    <svg viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </span>
                  <span className="BG" />
                </button>
              </a>
              <a href="mailto:9xhackedx9@gmail.com">
                <button className="GmailBtn">
                  <span className="svgContainer">
                    <svg viewBox="0 0 24 24" height={24} width={24} xmlns="http://www.w3.org/2000/svg">
                      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.910 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
                    </svg>
                  </span>
                  <span className="BG" />
                </button>
              </a>
            </div>
          </StyledWrapper>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8">
            {["About", "Skills", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs tracking-widest uppercase text-[#888] hover:text-gold transition-colors font-light"
              >
                {item}
              </a>
            ))}
          </div>

          <p className="text-xs text-[#555] font-light tracking-wider">
            © 2024
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
