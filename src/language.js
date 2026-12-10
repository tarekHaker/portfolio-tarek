import React, { createContext, useContext, useEffect, useState } from "react";
import * as en from "./content_option";

// French versions of the site texts
const fr = {
  meta: {
    ...en.meta,
    description:
      "Tarek Ben Zaied – ergothérapeute et développeur web Full Stack JavaScript (React, Node.js, MongoDB, MySQL) à Longueuil, Québec.",
  },
  introdata: {
    ...en.introdata,
    title: "Bonjour ! Je suis Tarek Ben Zaied",
    animated: {
      first: "Ergothérapeute",
      second: "Développeur web Full Stack",
      third: "À Longueuil, Québec",
    },
    description:
      "Ergothérapeute avec plus de 15 ans d’expérience en réadaptation, et développeur web Full Stack JavaScript (React, Node.js, MongoDB, MySQL). Je combine mon expérience en santé et mes compétences en informatique pour créer des solutions qui facilitent la vie quotidienne.",
  },
  dataabout: {
    title: "Un peu sur moi",
    aboutme:
      "Ergothérapeute de formation, je compte plus de quinze ans d’expérience clinique. L’ergothérapie vise à habiliter la personne à réaliser les occupations qui ont un sens pour elle (soins personnels, productivité, loisirs) afin de favoriser sa santé, son bien-être et sa participation sociale. Concrètement, l’ergothérapeute évalue les habiletés fonctionnelles, élabore et met en œuvre un plan d’intervention, compense les incapacités, diminue les situations de handicap et adapte l’environnement, dans le but de favoriser l’autonomie optimale de la personne en interaction avec son environnement.\n\nJ’ai exercé en santé mentale, dans un milieu de vie en Tunisie, puis en pédiatrie à Oman.\n\nParallèlement, je me suis formé au développement web Full Stack JavaScript. Je mets cette double compétence au service de solutions numériques centrées sur la personne, simples et accessibles.",
  },
  worktimeline: [
    {
      jobtitle: "Ergothérapeute – Santé mentale",
      where: "Tunisie",
      date: "Lieu de vie en psychiatrie",
    },
    {
      jobtitle: "Ergothérapeute – Pédiatrie",
      where: "Oman",
      date: "Réadaptation de l’enfant",
    },
    {
      jobtitle: "Assistant en réadaptation",
      where: "Canada",
      date: "Longueuil, Québec",
    },
  ],
  services: [
    {
      title: "Ergothérapie",
      description:
        "Évaluation fonctionnelle, réadaptation et plans d’intervention personnalisés pour aider les personnes à retrouver leur autonomie dans les activités quotidiennes : techniques adaptées, aides techniques, adaptation du domicile et du poste de travail, et soutien aux familles et aux proches aidants.",
    },
    {
      title: "Développement web",
      description:
        "Conception et développement d’applications web Full Stack adaptées à tous les écrans avec React, Node.js, MongoDB et MySQL, en misant sur des interfaces simples, accessibles et faciles à utiliser pour tous.",
    },
  ],
  contactConfig: {
    ...en.contactConfig,
    description:
      "Pour toute question, idée de collaboration ou offre d’emploi, n’hésitez pas à me contacter. Je suis toujours ouvert à de nouvelles rencontres professionnelles et à de nouveaux projets.",
  },
};

// Fixed labels of the interface
const ui = {
  en: {
    home: "Home", about: "About", contact: "Contact", aboutMe: "About me",
    experience: "Experience", skills: "Skills", services: "Services",
    contactMe: "Contact Me", getInTouch: "Get in touch", email: "Email",
    phone: "Phone", name: "Name", message: "Message", send: "Send",
    sending: "Sending...", sent: "Email sent successfully!",
    failed: "Failed to send!", followMe: "Follow Me", switchTo: "FR",
    switchLabel: "Voir le site en français",
    captcha: "Please check the box \u201cI'm not a robot\u201d.",
  },
  fr: {
    home: "Accueil", about: "À propos", contact: "Contact", aboutMe: "À propos de moi",
    experience: "Expérience", skills: "Compétences", services: "Services",
    contactMe: "Me contacter", getInTouch: "Écrivez-moi", email: "Courriel",
    phone: "Téléphone", name: "Nom", message: "Message", send: "Envoyer",
    sending: "Envoi...", sent: "Courriel envoyé avec succès !",
    failed: "L’envoi a échoué !", followMe: "Suivez-moi", switchTo: "EN",
    switchLabel: "View the site in English",
    captcha: "Veuillez cocher la case « Je ne suis pas un robot ».",
  },
};

const LanguageContext = createContext({ lang: "en", toggleLang: () => {} });

const readSavedLang = () => {
  try {
    return localStorage.getItem("lang") === "fr" ? "fr" : "en";
  } catch (e) {
    return "en";
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(readSavedLang);

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    try {
      localStorage.setItem("lang", lang);
    } catch (e) {}
  }, [lang]);

  const toggleLang = () => setLang(lang === "fr" ? "en" : "fr");

  return (
    <LanguageContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Returns the texts of the current language
export const useContent = () => {
  const { lang, toggleLang } = useContext(LanguageContext);
  const content = lang === "fr" ? { ...en, ...fr } : { ...en };
  return { ...content, lang, toggleLang, t: ui[lang] };
};
