/* IT / EN switch. Italian is the page as written; English replaces each text by lookup. The choice is remembered. */
(function () {
  'use strict';
  var EN = {
    "Vai al contenuto": "Skip to content",
    "Servizi": "Services",
    "Realizzazioni": "Projects",
    "La famiglia": "The family",
    "Contatti": "Contact",
    "Chiama 333 777 9038": "Call 333 777 9038",
    "Chiama": "Call",
    "Scrivi su WhatsApp": "Message us on WhatsApp",
    "Impresa di famiglia · Stezzano": "Family builders · Stezzano",
    "Costruiamo e": "We build and",
    "ristrutturiamo": "we renovate,",
    "a 360°.": "all round.",
    "Case nuove, ristrutturazioni, pratiche e smaltimento dei residui: tutto con la stessa impresa, in provincia di Bergamo.": "New homes, renovations, permits and waste removal: all with the same company, in the province of Bergamo.",
    "Ville via M. Polo": "Via M. Polo villas",
    "Coperture": "Roofs",
    "Interni": "Interiors",
    "Cantiere": "On site",
    "costruzioni e ristrutturazioni": "building and renovation",
    "generazioni: dal padre a Eugenio": "generations: from father to Eugenio",
    "su Google": "on Google",
    "01 · Servizi": "01 · Services",
    "Un'impresa sola, dalla prima pratica all'ultimo camion.": "One company, from the first permit to the last truck.",
    "Voi scegliete la casa. Al resto pensiamo noi, con un gruppo di geometri e architetti che lavora con l'impresa.": "You choose the home. We take care of the rest, with a group of surveyors and architects who work with the company.",
    "Tutti i servizi nel dettaglio": "All services in detail",
    "Nuove costruzioni": "New builds",
    "Villette con il box auto a fianco della casa, box interrati, spogliatoi per impianti sportivi.": "Houses with the garage beside the home, underground garages, changing rooms for sports facilities.",
    "Ristrutturazioni a 360°": "Full renovations",
    "Interni ed esterni rifatti da capo: pavimenti, bagni, facciate, coperture.": "Interiors and exteriors redone from scratch: floors, bathrooms, facades, roofs.",
    "Pratiche burocratiche": "Permits and paperwork",
    "Le pratiche edilizie e quelle per il recupero edilizio e l'IVA agevolata, seguite con consulenti tecnici.": "Building permits and the paperwork for renovation incentives and reduced VAT, handled with technical consultants.",
    "Trasporto e smaltimento": "Transport and disposal",
    "I residui dei lavori li portiamo via noi. Il cantiere si chiude pulito.": "We take the site waste away ourselves. The site is left clean.",
    "Esterni e piscine": "Outdoor areas and pools",
    "Piscine, pavimentazioni in pietra e sistemazioni del giardino.": "Pools, stone paving and garden works.",
    "Negozi e locali": "Shops and premises",
    "Negozi e spogliatoi, con lavori pensati per riaprire presto.": "Shops and changing rooms, with works planned so you reopen soon.",
    "Costruzioni": "New builds",
    "Ristrutturazioni": "Renovations",
    "Pratiche": "Permits",
    "Smaltimento": "Disposal",
    "Piscine": "Pools",
    "Negozi": "Shops",
    "02 · Realizzazioni": "02 · Projects",
    "Sei lavori nostri, tra Stezzano e la Bergamasca.": "Six of our projects, between Stezzano and the Bergamo area.",
    "Costruzioni · Stezzano · Vendute": "New builds · Stezzano · Sold",
    "Costruzione nuove ville": "New villas",
    "Costruzioni · Vendute": "New builds · Sold",
    "Realizzazione piscina": "Swimming pool",
    "Esterni": "Outdoor",
    "Cantiere Bellusco": "Bellusco site",
    "Ristrutturazioni · Bellusco": "Renovations · Bellusco",
    "Negozio ottica Verdello": "Optician's shop, Verdello",
    "Interni · Verdello": "Interiors · Verdello",
    "Box auto interrati": "Underground garages",
    "Foto e render dei nostri cantieri. Altri lavori: Cantiere Azzano San Paolo, spogliatoi V.D.M. a Cologno al Serio, spogliatoi impianti sportivi a Stezzano, parquet in bamboo.": "Photos and renders of our sites. Other projects: Azzano San Paolo site, V.D.M. changing rooms in Cologno al Serio, sports facility changing rooms in Stezzano, bamboo parquet.",
    "Vedi tutte le realizzazioni": "See all projects",
    "03 · Una storia di famiglia": "03 · A family story",
    "Dal padre a Eugenio, la stessa impresa.": "From father to Eugenio, the same company.",
    "Eugenio Agostinelli ha imparato il mestiere in cantiere con il padre, poi ha preso in mano l'attività di famiglia. Da allora l'impresa è cresciuta senza cambiare il modo di lavorare.": "Eugenio Agostinelli learned the trade on site with his father, then took over the family business. Since then the company has grown without changing the way it works.",
    "È la migliore impresa edile della Bergamasca. Il numero uno.": "The best building company in the Bergamo area. Number one.",
    "Angelo Francesco M., recensione Google": "Angelo Francesco M., Google review",
    "La storia dell'impresa": "The company's story",
    "Prima": "Before",
    "L'impresa del padre": "His father's company",
    "Anni di lavoro insieme, in cantiere, tra costruzioni e ristrutturazioni.": "Years of work together, on site, between new builds and renovations.",
    "Eugenio alla guida": "Eugenio takes the lead",
    "Porta avanti l'attività di famiglia. Corsi di aggiornamento sulle tecniche della bioedilizia, con geometri e architetti al fianco.": "He carries on the family business. Training courses on green building techniques, with surveyors and architects at his side.",
    "Le villette": "The houses",
    "Oltre alle ristrutturazioni, villette nuove con il box auto a fianco della casa.": "Besides renovations, new houses with the garage beside the home.",
    "Le pratiche": "The paperwork",
    "Pratiche di recupero edilizio e lavori con IVA agevolata, seguiti con consulenti tecnici.": "Renovation incentive paperwork and works with reduced VAT, handled with technical consultants.",
    "04 · Il servizio a 360°": "04 · The all-round service",
    "Tre cose che non dovrete fare voi.": "Three things you won't have to do.",
    "Correre in comune": "Queue at the town hall",
    "Coordinare le ditte": "Coordinate the trades",
    "Pensare ai calcinacci": "Deal with the rubble",
    "Ci pensiamo noi": "We take care of it",
    "Le pratiche burocratiche le sbrighiamo noi.": "We handle the paperwork.",
    "Costruzione e ristrutturazione con un'unica impresa.": "Building and renovation with a single company.",
    "Trasporto e smaltimento dei residui compresi.": "Waste transport and disposal included.",
    "05 · Contatti": "05 · Contact",
    "Venite a trovarci a Stezzano.": "Come and see us in Stezzano.",
    "Oppure chiamate: per un sopralluogo o un preventivo basta una telefonata.": "Or call: for a site visit or a quote, one phone call is enough.",
    "Cellulare e WhatsApp": "Mobile and WhatsApp",
    "Ufficio": "Office",
    "Sede": "Address",
    "Apri in Google Maps": "Open in Google Maps",
    "Non compilare": "Leave empty",
    "Nome e cognome": "Full name",
    "Telefono": "Phone",
    "Che lavoro vi serve": "What work do you need",
    "Ristrutturazione": "Renovation",
    "Nuova costruzione": "New build",
    "Piscina o esterni": "Pool or outdoor area",
    "Negozio o locale": "Shop or premises",
    "Solo pratiche": "Paperwork only",
    "Altro": "Other",
    "Messaggio": "Message",
    "Comune, tipo di immobile, cosa volete fare": "Town, type of property, what you want to do",
    "Invia la richiesta": "Send the request",
    "Vi richiamiamo noi. I dati servono solo per ricontattarvi.": "We call you back. Your details are used only to contact you.",
    "Foto: realizzazioni dal sito dell'impresa; altre foto indicative Unsplash.": "Photos: projects from the company's website; other photos are indicative (Unsplash).",
    "Sito di Pheme Growth": "Website by Pheme Growth",
    "Apri il menu": "Open the menu",
    "Chiudi il menu": "Close the menu",
    "Menu principale": "Main menu",
    "Lingua": "Language",
    "In breve": "At a glance",
    "Contatti rapidi": "Quick contacts",
    "Foto di lavori e cantieri": "Photos of projects and sites",
    "Indicate nome e cognome.": "Please enter your full name.",
    "Indicate un numero per richiamarvi.": "Please enter a number we can call you back on.",
    "Indicate un indirizzo email valido.": "Please enter a valid email address.",
    "Descrivete in due righe il lavoro.": "Please describe the work in a couple of lines.",
    "Campo obbligatorio.": "Required field.",
    "Chiedi un preventivo": "Ask for a quote",
    "Villette con il box auto a fianco": "Houses with the garage beside the home",
    "Spogliatoi per impianti sportivi": "Changing rooms for sports facilities",
    "Pavimenti e bagni": "Floors and bathrooms",
    "Facciate": "Facades",
    "Pratiche edilizie": "Building permits",
    "Recupero edilizio": "Renovation incentives",
    "IVA agevolata": "Reduced VAT",
    "Trasporto dei residui": "Waste transport",
    "Cantiere pulito a fine lavori": "A clean site when the work ends",
    "Pavimentazioni in pietra": "Stone paving",
    "Sistemazioni del giardino": "Garden works",
    "Spogliatoi": "Changing rooms",
    "Avete un lavoro in mente?": "Do you have a project in mind?",
    "Per un sopralluogo o un preventivo basta una telefonata.": "For a site visit or a quote, one phone call is enough.",
    "Scrivici": "Write to us",
    "Foto e render dei nostri cantieri.": "Photos and renders of our sites.",
    "Filtra i lavori": "Filter the projects",
    "Tutti": "All",
    "Altri lavori": "Other projects",
    "Cantiere Azzano San Paolo": "Azzano San Paolo site",
    "Spogliatoi V.D.M.": "V.D.M. changing rooms",
    "Spogliatoi impianti sportivi": "Sports facility changing rooms",
    "Parquet in bamboo": "Bamboo parquet",
    "Una storia di famiglia": "A family story",
    "Una storia di famiglia.": "A family story.",
    "Le tappe": "The milestones",
    "Richiesta ricevuta": "Request received",
    "Grazie": "Thank you",
    "Abbiamo ricevuto il vostro messaggio e vi richiamiamo al più presto. Se è urgente, chiamate o scrivete su WhatsApp.": "We have received your message and will call you back as soon as possible. If it is urgent, call or message us on WhatsApp.",
    "Torna alla pagina iniziale": "Back to the home page",
    "Impresa Edile Agostinelli | Costruzioni e ristrutturazioni a Stezzano": "Impresa Edile Agostinelli | Building and renovation in Stezzano",
    "Servizi | Impresa Edile Agostinelli, Stezzano": "Services | Impresa Edile Agostinelli, Stezzano",
    "Realizzazioni | Impresa Edile Agostinelli, Stezzano": "Projects | Impresa Edile Agostinelli, Stezzano",
    "La famiglia | Impresa Edile Agostinelli, Stezzano": "The family | Impresa Edile Agostinelli, Stezzano",
    "Contatti | Impresa Edile Agostinelli, Stezzano": "Contact | Impresa Edile Agostinelli, Stezzano",
    "Grazie | Impresa Edile Agostinelli, Stezzano": "Thank you | Impresa Edile Agostinelli, Stezzano"
  };
  var d = document, lang = 'it';
  try { lang = localStorage.getItem('lang') || 'it'; } catch (e) {}
  var q = /[?&]lang=(it|en)/.exec(window.location.search);
  if (q) lang = q[1];
  var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
  var ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
  var nodes = null, attrs = null, title0 = d.title;

  function collect() {
    nodes = []; attrs = [];
    var w = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentNode && n.parentNode.nodeName;
      if (p === 'SCRIPT' || p === 'STYLE') continue;
      var k = norm(n.nodeValue);
      if (k && EN[k]) nodes.push({ n: n, it: n.nodeValue, k: k });
    }
    d.querySelectorAll('[placeholder],[aria-label],[alt],[title]').forEach(function (el) {
      ATTRS.forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && EN[norm(v)]) attrs.push({ el: el, a: a, it: v });
      });
    });
  }
  function apply() {
    if (!nodes) collect();
    var en = lang === 'en';
    nodes.forEach(function (o) { o.n.nodeValue = en ? o.it.replace(o.it.trim(), EN[o.k]) : o.it; });
    attrs.forEach(function (o) { o.el.setAttribute(o.a, en ? EN[norm(o.it)] : o.it); });
    d.title = en && EN[title0] ? EN[title0] : title0;
    d.documentElement.lang = lang;
    d.querySelectorAll('[data-lang]').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  window.I18N = {
    t: function (s) { return lang === 'en' && EN[s] ? EN[s] : s; },
    set: function (l) { lang = l === 'en' ? 'en' : 'it'; try { localStorage.setItem('lang', lang); } catch (e) {} apply(); },
    lang: function () { return lang; }
  };
  apply();
})();
