const translations = {
  fr: {
    welcome: "Bienvenue sur AutoRent Manager",
    loginSuccess: "Connexion réussie"
  },
  en: {
    welcome: "Welcome to AutoRent Manager",
    loginSuccess: "Login successful"
  },
  ar: {
    welcome: "مرحبًا بك في أوتوريت مانجر",
    loginSuccess: "تم تسجيل الدخول بنجاح"
  }
};

module.exports = (lang = 'fr') => translations[lang] || translations.fr;