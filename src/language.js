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
      "Ergothérapeute avec plus de 15 ans d’expérience en réadaptation, et développeur web Full Stack JavaScript (React, Node.js, MongoDB, MySQL). J’allie le soin des personnes et les compétences techniques pour créer des solutions qui facilitent la vie quotidienne.",
  },
  dataabout: {
    title: "Un peu sur moi",
    aboutme:
      "Je suis Tarek Ben Zaied, ergothérapeute et développeur web Full Stack JavaScript. L’ergothérapie est une profession de la santé qui aide les personnes de tous âges à réaliser les activités du quotidien qui comptent pour elles (soins personnels, travail, école et loisirs) à la suite d’une maladie, d’un accident ou en situation de handicap. L’ergothérapeute évalue les obstacles physiques, cognitifs et environnementaux, puis utilise la réadaptation, des techniques adaptées, des aides techniques et l’adaptation du domicile ou du poste de travail pour favoriser l’autonomie. Ses domaines comprennent la pédiatrie, la neurologie, la réadaptation musculosquelettique, la gériatrie, la santé mentale, l’ergonomie et le soutien à domicile. J’ai exercé l’ergothérapie en Tunisie et à Oman. Au Canada, je travaille comme assistant en réadaptation à Longueuil, Québec. En parallèle, je me suis formé au développement web Full Stack JavaScript, et je réunis ces deux mondes : comprendre les besoins des personnes et créer des outils web clairs et accessibles.",
  },
  worktimeline: [
    {
      jobtitle: "Ergothérapeute",
      where: "Tunisie",
      date: "Soutien à domicile et réadaptation de personnes atteintes de maladies neuromusculaires",
    },
    {
      jobtitle: "Ergothérapeute",
      where: "Oman",
      date: "Réadaptation de personnes en situation de handicap",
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
  },
  fr: {
    home: "Accueil", about: "À propos", contact: "Contact", aboutMe: "À propos de moi",
    experience: "Expérience", skills: "Compétences", services: "Services",
    contactMe: "Me contacter", getInTouch: "Écrivez-moi", email: "Courriel",
    phone: "Téléphone", name: "Nom", message: "Message", send: "Envoyer",
    sending: "Envoi...", sent: "Courriel envoyé avec succès !",
    failed: "L’envoi a échoué !", followMe: "Suivez-moi", switchTo: "EN",
    switchLabel: "View the site in English",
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
