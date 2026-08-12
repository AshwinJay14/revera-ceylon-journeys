"use client";

import { useEffect } from "react";
import { translations } from "@/data/translations";

type Language = keyof typeof translations;

export function SiteEnhancements() {
  useEffect(() => {
    const navbar = document.getElementById("navbar");
    const onScroll = () => navbar?.classList.toggle("scrolled", window.scrollY > 80 || window.location.pathname !== "/");
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    revealElements.forEach((element) => revealObserver.observe(element));

    const languageButton = document.getElementById("langToggle");
    const applyLanguage = (language: Language) => {
      document.documentElement.lang = language === "jp" ? "ja" : language;
      languageButton?.querySelectorAll("span").forEach((span) => span.classList.toggle("active", span.textContent?.toLowerCase() === language));
      document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n as keyof (typeof translations)[Language] | undefined;
        if (key && translations[language][key]) element.textContent = translations[language][key];
      });
    };
    let language = (localStorage.getItem("reveraLang") as Language | null) ?? "en";
    applyLanguage(language);
    const changeLanguage = () => {
      language = language === "en" ? "jp" : language === "jp" ? "de" : "en";
      localStorage.setItem("reveraLang", language);
      applyLanguage(language);
    };
    languageButton?.addEventListener("click", changeLanguage);

    const inquiryForm = document.getElementById("inquiryForm") as HTMLFormElement | null;
    const handleSubmit = (event: Event) => {
      event.preventDefault();
      if (!inquiryForm) return;
      const values = new FormData(inquiryForm);
      const subject = encodeURIComponent("Travel enquiry from Revera website");
      const body = encodeURIComponent(Array.from(values.entries()).map(([key, value]) => `${key}: ${value}`).join("\n"));
      window.location.href = `mailto:contact@reveraceylon.com?subject=${subject}&body=${body}`;
    };
    inquiryForm?.addEventListener("submit", handleSubmit);

    return () => {
      window.removeEventListener("scroll", onScroll);
      revealObserver.disconnect();
      languageButton?.removeEventListener("click", changeLanguage);
      inquiryForm?.removeEventListener("submit", handleSubmit);
    };
  }, []);

  return null;
}
