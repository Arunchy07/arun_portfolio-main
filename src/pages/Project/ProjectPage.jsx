import React, { useState } from "react";
import "./ProjectPage.css";
import Modal from "./Modal";
import HeaderPage from "../../components/Header/HeaderPage";
import Footer from "../../components/Footer/Footer";
import ParticleBackground from "../../components/ParticlesBg/ParticleBackground";
import ScrollToTop from "../../components/ScrollToTop/ScrollToTop";
import { FormattedMessage } from "react-intl";

const projectsData = [
  {
    id: 9,
    img: "proyecto-9.png",
    title: "BlissPhool FlowerSuggestion Website.",
    description: "This Web is made for flower suggest for different Events",
    link: "https://BlissPhool.com",
    technologies: [
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg",
    ],
  },
  {
    id: 3,
    img: "proyecto-3.png",
    title: "BLUEMOO, is Dairy website",
    description: "Developed and maintained the BLUEMOO Dairy website, showcasing products, nutritional details, and promotions with a user-friendly interface.",
    link: "https://BlueMoo.com",
    technologies: [
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg",
      "https://logowik.com/content/uploads/images/tailwind-css3232.logowik.com.webp",
      "https://download.logo.wine/logo/Django_(web_framework)/Django_(web_framework)-Logo.wine.png",
      "https://tse1.mm.bing.net/th/id/OIP.BxNFQE_tKp5YJ8XVx9PAdgHaGQ?rs=1&pid=ImgDetMain&o=7&rm=3",
      "https://tse3.mm.bing.net/th/id/OIP.KvXJa7Z1CKC9CmoSn4jCZAHaHU?rs=1&pid=ImgDetMain&o=7&rm=3",
    ],
  },
  {
    id: 6,
    img: "proyecto-6.png",
    title: "Bliss-Phool, is a Flower Suggestion Website.",
    description: "Discover vibrant, handpicked blooms—roses, lilies, orchids, tulips—perfect for every occasion, expressing love, joy, and heartfelt moments.",
    link: "https://bliss_Phool.com",
    technologies: [
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
    ],
  },
  {
    id: 5,
    img: "proyecto-5.png",
    title: "Radha Krishna Pharmacy, is pharmacy store website .",
    description: "Radha Krishna Pharmacy delivers trusted healthcare solutions, quality medicines, wellness products, and expert care to your doorstep with love and commitment.",
    link: "https://arunchy07.github.io/radha/",
    technologies: [
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg",
    ],
  },
  {
    id: 7,
    img: "proyecto-7.png",
    title: "Fix Tool, is a electronic Service website.",
    description: "Reliable electronic repair service offering quick diagnostics, affordable fixes, skilled technicians, genuine parts, customer support, and online booking convenience.",
    link: "https://arunchy07.github.io/ChotuElectronics/",
    technologies: [
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg",
      "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-plain.svg",
    ],
  },
  {
    id: 8,
    img: "proyecto-8.png",
    title: "Mad Libs Generator Or Story Generator",
    description: "Developed an interactive Mad Libs project using Python that dynamically generates fun and personalized stories based on user input. Implemented a Tkinter-based GUI to allow users to enter nouns, verbs, adjectives, places, and other words, which are then inserted into randomly selected story templates.",
    link: "https://Mad-lips.com",
    technologies: [
      "https://tse4.mm.bing.net/th/id/OIP.dJToM1TiZiJA0GYwzDHwjQHaHY?rs=1&pid=ImgDetMain&o=7&rm=3",
      "https://1.bp.blogspot.com/-2JFX5AsWbbU/Wp428R7Z0JI/AAAAAAAAEyk/Fob3mX_pLvU64_LRdLBwqBQXAX5dBERfQCLcBGAs/s1600/write-a-python-tkinter-based-desktop-app.png",
    ],
  },
];

const proyectsImg = require.context("../../img", true);

const Project = () => {
  const [modalState, setModalState] = useState({
    isOpen: false,
    selectedProject: null,
  });

  const openModal = (project) => {
    setModalState({
      isOpen: true,
      selectedProject: project,
    });
  };

  const closeModal = () => {
    setModalState({
      isOpen: false,
      selectedProject: null,
    });
  };

  const ProjectCard = ({ project, onOpenModal }) => {
    return (
      <div className="projects__item">
        <button
          onClick={() => onOpenModal(project)}
          className="projects__img-btn"
          style={{ all: "unset", cursor: "pointer" }}
          aria-label={`Open modal for project ${project.title}`}
        >
          <img
            src={proyectsImg(`./${project.img}`)}
            alt={project.title}
            className="projects__img"
          />
        </button>
      </div>
    );
  };

  return (
    <div>
      <HeaderPage />
      <ParticleBackground />
      <main>
        <section className="projects__grid paginas-web">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} onOpenModal={openModal} />
          ))}
        </section>
      </main>

      {modalState.selectedProject && (
        <Modal estado={modalState.isOpen} cambiarEstado={closeModal}>
          <div className="content-modal">
            <div className="pw-content">
              <div className="eins-modal-preview">
                <img
                  src={proyectsImg(`./${modalState.selectedProject.img}`)}
                  alt={modalState.selectedProject.title}
                />
              </div>
              <div className="eins-modal-text">
                <p>
                  <FormattedMessage id={`projects-info-${modalState.selectedProject.id}-p1`} defaultMessage={modalState.selectedProject.title} />
                </p>
                <p>
                  <FormattedMessage id={`projects-info-${modalState.selectedProject.id}-p2`} defaultMessage={modalState.selectedProject.description} />
                </p>
                <div className="eins-modal-text-2">
                  <span>Link:</span>{" "}
                  <a href={modalState.selectedProject.link} target="_blank" rel="noreferrer">
                    {modalState.selectedProject.link}
                  </a>
                </div>
                <div className="eins-modal-text-3">
                  <span>
                    <FormattedMessage id="projects-tec" defaultMessage="Used technology:" />
                  </span>
                  <div className="eins-modal-tec">
                    {modalState.selectedProject.technologies.map((techUrl, index) => (
                      <img key={index} src={techUrl} alt="Technology icon" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}

      <ScrollToTop />
      <Footer />
    </div>
  );
};

export default Project;