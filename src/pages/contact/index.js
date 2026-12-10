import React, { useState, useEffect, useRef } from "react";
import * as emailjs from "emailjs-com";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col, Alert } from "react-bootstrap";
import { useContent } from "../../language";

export const ContactUs = () => {
  const { meta, contactConfig, t, lang } = useContent();
  const siteKey = contactConfig.RECAPTCHA_SITE_KEY;
  const captchaBox = useRef(null);
  const captchaId = useRef(null);
  const [formData, setFormdata] = useState({
    email: "",
    name: "",
    message: "",
    loading: false,
    show: false,
    alertmessage: "",
    variant: "",
  });

  // Load Google reCAPTCHA v2 and show the "I'm not a robot" box
  useEffect(() => {
    if (!siteKey) return;
    const showBox = () => {
      if (
        captchaBox.current &&
        captchaId.current === null &&
        window.grecaptcha &&
        window.grecaptcha.render
      ) {
        captchaId.current = window.grecaptcha.render(captchaBox.current, {
          sitekey: siteKey,
        });
      }
    };
    if (window.grecaptcha && window.grecaptcha.render) {
      showBox();
      return;
    }
    window.onRecaptchaLoad = showBox;
    if (!document.getElementById("recaptcha-script")) {
      const script = document.createElement("script");
      script.id = "recaptcha-script";
      script.src = `https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit&hl=${lang}`;
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }
  }, [siteKey, lang]);

  const resetCaptcha = () => {
    if (siteKey && window.grecaptcha && captchaId.current !== null) {
      window.grecaptcha.reset(captchaId.current);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let captchaToken = "";
    if (siteKey) {
      captchaToken =
        window.grecaptcha && captchaId.current !== null
          ? window.grecaptcha.getResponse(captchaId.current)
          : "";
      if (!captchaToken) {
        setFormdata({
          ...formData,
          alertmessage: t.captcha,
          variant: "danger",
          show: true,
        });
        return;
      }
    }

    setFormdata((prevState) => ({ ...prevState, loading: true }));

    const templateParams = {
      from_name: formData.email,
      user_name: formData.name,
      to_name: contactConfig.YOUR_EMAIL,
      message: formData.message,
    };
    if (captchaToken) {
      templateParams["g-recaptcha-response"] = captchaToken;
    }

    emailjs
      .send(
        contactConfig.YOUR_SERVICE_ID,
        contactConfig.YOUR_TEMPLATE_ID,
        templateParams,
        contactConfig.YOUR_USER_ID
      )
      .then(
        (result) => {
          console.log(result.text);
          resetCaptcha();
          setFormdata({
            email: "",
            name: "",
            message: "",
            loading: false,
            alertmessage: t.sent,
            variant: "success",
            show: true,
          });
        },
        (error) => {
          console.log(error.text);
          resetCaptcha();
          setFormdata({
            ...formData,
            loading: false,
            alertmessage: `${t.failed} ${error.text}`,
            variant: "danger",
            show: true,
          });
          document.getElementsByClassName("co_alert")[0].scrollIntoView();
        }
      );
  };

  const handleChange = (e) => {
    setFormdata({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <HelmetProvider>
      <Container>
        <Helmet>
          <meta charSet="utf-8" />
          <title>{meta.title} | {t.contact}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4">{t.contactMe}</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <Row className="sec_sp">
          <Col lg="12">
            <Alert
              variant={formData.variant}
              className={`rounded-0 co_alert ${formData.show ? "d-block" : "d-none"}`}
              onClose={() => setFormdata({ ...formData, show: false })}
              dismissible
            >
              <p className="my-0">{formData.alertmessage}</p>
            </Alert>
          </Col>
          <Col lg="5" className="mb-5">
            <h3 className="color_sec py-4">{t.getInTouch}</h3>
            <address>
              <strong>{t.email}:</strong>{" "}
              <a href={`mailto:${contactConfig.YOUR_EMAIL}`}>
                {contactConfig.YOUR_EMAIL}
              </a>
              <br />
              <br />
              {contactConfig.hasOwnProperty("YOUR_FONE") ? (
                <p>
                  <strong>{t.phone}:</strong> {contactConfig.YOUR_FONE}
                </p>
              ) : (
                ""
              )}
            </address>
            <p>{contactConfig.description}</p>
          </Col>
          <Col lg="7" className="d-flex align-items-center">
            <form onSubmit={handleSubmit} className="contact__form w-100">
              <Row>
                <Col lg="6" className="form-group">
                  <input
                    className="form-control"
                    id="name"
                    name="name"
                    placeholder={t.name}
                    value={formData.name}
                    type="text"
                    required
                    onChange={handleChange}
                  />
                </Col>
                <Col lg="6" className="form-group">
 
                  <input
                    className="form-control rounded-0"
                    id="email"
                    name="email"
                    placeholder={t.email}
                    type="email"
                    value={formData.email}
                    required
                    onChange={handleChange}
                  />
                </Col>
              </Row>
              <textarea
                className="form-control rounded-0"
                id="message"
                name="message"
                placeholder={t.message}
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <br />
              {siteKey ? <div ref={captchaBox} className="mb-3"></div> : null}
              <Row>
                <Col lg="12" className="form-group">
                  <button className="btn ac_btn" type="submit">
                    {formData.loading ? t.sending : t.send}
                  </button>
                </Col>
              </Row>
            </form>
          </Col>
        </Row>
      </Container>
      <div className={formData.loading ? "loading-bar" : "d-none"}></div>
    </HelmetProvider>
  );
};
