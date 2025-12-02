
(function () {
  const el = document.getElementById('personal-msg');
  if (!el) return;

  function getTimeOfDayMessage(hour, lang) {
    const messages = {
      es: {
        morning: "¡Buenos días! ¿Listo para disfrutar de algo delicioso?",
        afternoon: "¡Buenas tardes! ¿Te apetece probar nuestras especialidades?",
        evening: "¡Buenas noches! Relájate y disfruta de nuestros sabores.",
        night: "¡Hola! Aunque es de noche, aún puedes explorar nuestro menú."
      },
      en: {
        morning: "Good morning! Ready to enjoy something tasty?",
        afternoon: "Good afternoon! Fancy trying our specialties?",
        evening: "Good evening! Relax and enjoy our flavors.",
        night: "Hi! It's late, but you can still browse our menu."
      }
    };

    const m = messages[lang] || messages['en'];

    if (hour >= 6 && hour < 12) return m.morning;
    if (hour >= 12 && hour < 18) return m.afternoon;
    if (hour >= 18 && hour < 22) return m.evening;
    return m.night;
  }

  function getGreetingPrefix(lang) {
    return (lang === 'es') ? '¡Hola!' : 'Hi!';
  }

  function showMessage() {
    const now = new Date();
    const hour = now.getHours();
    const lang = (navigator.language || 'en').slice(0,2).toLowerCase();

    const timeMessage = getTimeOfDayMessage(hour, lang);
    const prefix = getGreetingPrefix(lang);

    const name = localStorage.getItem('visitorName');
    const namePart = name ? (' ' + name) : '';

    el.innerHTML =
      '<p class="personal-message">' +
      prefix + namePart + ' — ' + timeMessage +
      '</p>';
  }

  // API pública opcional:
  window.personalMessages = {
    setName: function(name) {
      localStorage.setItem('visitorName', name);
      showMessage();
    },
    clearName: function() {
      localStorage.removeItem('visitorName');
      showMessage();
    },
    refresh: function() {
      showMessage();
    }
  };

  showMessage();
  setInterval(showMessage, 15 * 60 * 1000);
})();
