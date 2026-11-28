/**
 * 100% of user-facing copy lives here. FR defines the shape; EN / DE / AR are
 * type-checked against it so no string can silently fall back to French.
 */

const fr = {
  meta: {
    title: "GPTARB — Langues & Bac à Casablanca",
    description:
      "Préparation Bac Maroc et langues (allemand A1–B2, IELTS, TCF Canada) à Casablanca, Casablanca. Groupes ≤ 12, examens blancs mensuels, suivi WhatsApp des parents. Diagnostic 45 min offert.",
  },
  localeNames: { fr: "FR", ar: "عربي", en: "EN", de: "DE" },
  nav: {
    programs: "Programmes",
    orientation: "Orientation express",
    method: "Méthode",
    resources: "Ressources gratuites",
    faq: "FAQ",
    book: "Réserver mon diagnostic",
    menu: "Ouvrir le menu",
    close: "Fermer le menu",
  },
  common: {
    free: "Gratuit",
    min: "min",
    perMonth: "/ mois",
    from: "À partir de",
    hoursWeek: "h / semaine",
    maxStudents: "élèves max",
    viewProgram: "Voir le programme",
    noCommitment: "Sans engagement annuel",
    name: "Nom complet",
    phone: "Téléphone",
    namePlaceholder: "Votre nom et prénom",
    phonePlaceholder: "06xx xx xx xx",
    send: "Envoyer",
    close: "Fermer",
    download: "Télécharger",
    preview: "Aperçu",
    back: "Retour",
    next: "Continuer",
    step: "Étape",
    of: "sur",
    included: "Inclus",
    group: "Groupes ≤ 12",
  },
  hero: {
    eyebrow: "CASABLANCA — INSCRIPTIONS OUVERTES",
    parentsLabel: "Parents · 1ère & 2ème Bac",
    studentsLabel: "Élèves & jeunes pros · Certifications",
    h1Line1: "Maîtrisez une langue.",
    h1Line2: "Décrochez votre mention.",
    subParents:
      "Pour les parents de 1ère & 2ème Bac : des groupes de 12 maximum, des examens blancs chronométrés et un bilan mensuel envoyé sur WhatsApp. Pas d'engagement annuel.",
    subStudents:
      "Pour vous : allemand A1→B2, IELTS ou TCF Canada. Un plan daté, des mock exams et des créneaux soir & samedi pour aller vite vers la certification.",
    pills: ["Groupes ≤ 12 élèves", "Examens blancs mensuels", "Sans engagement annuel"],
    card: {
      kicker: "DIAGNOSTIC DE NIVEAU",
      title: "45 minutes pour savoir exactement où vous en êtes.",
      subtitle: "Choisissez votre parcours. Nous vous appelons sur WhatsApp sous 24 h.",
      trackLabel: "Votre parcours",
      tracks: [
        "Allemand A1→B2 / Ausbildung",
        "IELTS / TCF Canada",
        "2ème Bac SM · PC · SVT · Éco",
        "1ère Bac Régional",
      ],
      cta: "Réserver mon diagnostic gratuit",
      footnote: "45 min · En centre ou sur WhatsApp · Zéro engagement",
      privacy: "Vos données restent entre nous. Aucun spam, jamais.",
    },
    scroll: "Découvrir",
  },
  proof: {
    kpis: [
      { value: 94, prefix: "", suffix: "%", label: "Mention Bien & Très Bien au Bac" },
      { value: 12, prefix: "≤", suffix: "", label: "Élèves maximum par classe" },
      { value: 45, prefix: "", suffix: " min", label: "Bilan de niveau offert" },
      { value: 6, prefix: "", suffix: "j/7", label: "Ouvert de 09h à 21h" },
    ],
    marquee:
      "ALLEMAND GOETHE A1→B2 · IELTS ACADEMIC · TCF CANADA · 2ÈME BAC SM & PC · BAC SVT · BAC ÉCONOMIE · RÉGIONAL 1ÈRE BAC · EXAMENS BLANCS · SUIVI PARENTS · ",
  },
  orientation: {
    eyebrow: "ORIENTATION EXPRESS",
    title: "3 clics. Le bon programme. Le bon créneau.",
    subtitle:
      "Répondez à trois questions, on vous donne le code exact du module, le tarif MAD et le créneau disponible — puis on ouvre WhatsApp avec le message déjà écrit.",
    steps: [
      {
        label: "Objectif",
        title: "Quel est votre objectif ?",
        hint: "Une seule réponse suffit.",
        options: [
          { id: "germany", label: "Études / Ausbildung en Allemagne", detail: "Goethe, telc, dossier Ausbildung" },
          { id: "immigration", label: "Immigration TCF / IELTS", detail: "Points pour le Canada ou l'université" },
          { id: "bac", label: "Mention au Bac national", detail: "2ème Bac SM, PC, SVT ou Éco" },
          { id: "regional", label: "Régional 1ère Bac", detail: "Poser les bases dès la 1ère" },
        ],
      },
      {
        label: "Niveau / Filière",
        title: "Où en êtes-vous aujourd'hui ?",
        hint: "Soyez honnête — c'est gratuit.",
        options: [
          { id: "debutant", label: "Débutant", detail: "Je pars de zéro ou presque" },
          { id: "intermediaire", label: "Intermédiaire", detail: "J'ai déjà des bases solides" },
          { id: "sm_pc", label: "Sciences Maths / PC", detail: "2ème Bac scientifique" },
          { id: "svt_eco", label: "SVT / Économie", detail: "2ème Bac SVT ou Éco" },
        ],
      },
      {
        label: "Créneau",
        title: "Quand pouvez-vous venir ?",
        hint: "Les deux créneaux sont ouverts en septembre.",
        options: [
          { id: "evening", label: "Soirée en semaine", detail: "17h30 – 21h, du lundi au jeudi" },
          { id: "saturday", label: "Week-end Samedi", detail: "09h – 17h, sessions intensives" },
        ],
      },
    ],
    result: {
      kicker: "VOTRE RECOMMANDATION",
      title: "Voici votre programme idéal.",
      codeLabel: "Code module",
      hoursLabel: "Heures hebdomadaires",
      priceLabel: "Tarif mensuel",
      scheduleNote: "Créneau confirmé lors du diagnostic.",
      cta: "Réserver ce module sur WhatsApp",
      restart: "Recommencer",
      fineprint: "Tarif mensuel, payable mensuellement. Aucun engagement annuel.",
    },
  },
  programs: {
    eyebrow: "PROGRAMMES",
    title: "Deux voies. Une seule exigence.",
    subtitle:
      "Langues & certifications pour aller vite à l'international. Soutien Bac pour sécuriser la mention. Même méthode, mêmes groupes réduits.",
    tabs: ["Tous (07)", "Langues & Certifications (03)", "Préparation Bac Maroc (04)"],
    card: {
      from: "dès",
      hoursWeek: "h / semaine",
      group: "Groupe ≤ 12",
      enroll: "Choisir ce programme",
      diagnostic: "Diagnostic offert",
    },
    config: {
      eyebrow: "CONFIGURATEUR DE TARIF",
      title: "Composez votre mois, prix en direct.",
      subtitle:
        "Un, deux ou trois modules. La remise s'applique automatiquement. Vous voyez le total MAD avant d'écrire à quelqu'un.",
      modulesTitle: "Modules",
      modulesHint: "Sélectionnez 1 à 3 modules",
      scheduleTitle: "Votre créneau",
      schedules: {
        evening: { label: "Soir en semaine", detail: "17h30 – 21h · Lun–Jeu" },
        saturday: { label: "Samedi intensif", detail: "09h – 17h · Une fois par semaine" },
      },
      summaryTitle: "Votre parcours",
      subtotal: "Sous-total",
      discount: "Remise multi-modules",
      discountOne: "1 module · prix unitaire",
      discountTwo: "2 modules · −10%",
      discountThree: "3 modules · −15%",
      total: "Total mensuel",
      hours: "Hours / semaine",
      save: "Vous économisez",
      cta: "Envoyer ma demande sur WhatsApp",
      empty: "Choisissez au moins un module pour voir votre tarif.",
      note: "Paiement mensuel. Aucun frais de dossier caché.",
      remove: "Retirer",
    },
  },
  courses: {
    deA1B2: {
      title: "Allemand A1 → B2 / Ausbildung",
      tag: "DE-A1B2 · Goethe & telc",
      desc: "De la première phrase au dossier Ausbildung : grammaire, expression orale et simulation d'entretien.",
    },
    goethe: {
      title: "Préparation Goethe-Zertifikat B1/B2",
      tag: "DE-B2+ · Certification",
      desc: "Épreuves chronométrées, corrigés détaillés et stratégie d'examen pour viser le score requis du premier coup.",
    },
    ielts: {
      title: "IELTS Academic",
      tag: "EN-IELTS · 6.5+",
      desc: "Listening, Reading, Writing et Speaking avec mock exams complets et feedback individuel chaque semaine.",
    },
    tcf: {
      title: "TCF Canada",
      tag: "FR-TCF · Immigration",
      desc: "Compréhension, expression écrite et orale entraînées sur le format officiel pour maximiser vos points.",
    },
    maths: {
      title: "Maths 2ème Bac SM",
      tag: "BAC-2SM · Sciences",
      desc: "Reprise chapitre par chapitre, méthodes de résolution et annales corrigées du Bac marocain.",
    },
    pc: {
      title: "Physique-Chimie 2ème Bac",
      tag: "BAC-2PC · Sciences",
      desc: "Cours assistant + TP guidés, exercices de niveau Bac et préparation aux examens blancs.",
    },
    svt: {
      title: "SVT 2ème Bac",
      tag: "BAC-2SVT · Sciences",
      desc: "Schémas, définitions clés et entraînement intensif sur les annales des cinq dernières années.",
    },
    eco: {
      title: "Économie 2ème Bac",
      tag: "BAC-2ECO · Économie",
      desc: "Dissertations et épreuves composites corrigées, avec une méthode claire pour structurer les réponses.",
    },
    francais: {
      title: "Français Bac",
      tag: "BAC-FR · Toutes filières",
      desc: "Compréhension, commentaire et expression écrite : la clé pour gagner des points dans toutes les filières.",
    },
    regional: {
      title: "1ère Bac Régional",
      tag: "BAC-1REG · Fondations",
      desc: "Poser les bases avant la 2ème, éviter les trous et arriver en terminale avec confiance.",
    },
  },
  vault: {
    eyebrow: "RESSOURCES GRATUITES",
    title: "La réserve d'étude. Sans paywall.",
    subtitle:
      "Annales corrigées et checklists d'examen utilisées en centre. Laissez-nous votre contact, on vous les envoie immédiatement sur WhatsApp.",
    gate: {
      title: "Débloquer la ressource",
      desc: "Votre numéro nous sert uniquement à vous envoyer le fichier et à répondre à vos questions.",
      cta: "Recevoir sur WhatsApp",
      note: "Aucun engagement. Pas de newsletter non sollicitée.",
    },
    unlocked: {
      title: "C'est prêt.",
      desc: "Le fichier est à vous. Vous pouvez aussi le recevoir sur WhatsApp pour l'ouvrir sur votre téléphone.",
      download: "Télécharger le fichier",
    },
    preview: "APERÇU DU CONTENU",
    resources: [
      { id: "annales-maths", title: "Annales Bac Maroc — Maths", detail: "SM · 5 sessions corrigées", kind: "PDF · 24 pages" },
      { id: "annales-pc", title: "Annales Bac Maroc — Physique-Chimie", detail: "Sciences · Sujets + corrigés", kind: "PDF · 20 pages" },
      { id: "annales-svt", title: "Annales Bac Maroc — SVT", detail: "Sciences · QCM & dissertations", kind: "PDF · 18 pages" },
      { id: "annales-eco", title: "Annales Bac Maroc — Économie", detail: "Éco · Composites corrigées", kind: "PDF · 22 pages" },
      { id: "goethe-guide", title: "Guide Goethe-Zertifikat B1/B2", detail: "Format d'épreuve + vocabulaire clé", kind: "PDF · 16 pages" },
      { id: "tcf-checklist", title: "Checklist TCF Canada", detail: "400 mots essentiels + stratégie", kind: "PDF · 12 pages" },
    ],
    file: {
      intro: "GPTARB — ressource d'étude gratuite",
      tip: "Conseil : imprimez ce document et cochez chaque point au fur et à mesure.",
      footer: "Casablanca, Maroc · +212 6XX XXX XXX",
    },
  },
  method: {
    eyebrow: "LA MÉTHODE GPTARB",
    title: "Quatre étapes. Zéro improvisation.",
    subtitle:
      "Ce qui nous distingue d'un cours à domicile informel : chaque étape est datée, mesurée et communiquée aux parents.",
    steps: [
      {
        num: "01",
        title: "Diagnostic écrit & oral",
        desc: "45 minutes pour situer le niveau réel, repérer les lacunes et fixer un point de départ objectif.",
      },
      {
        num: "02",
        title: "Plan daté par chapitre",
        desc: "Un rétroplanning clair, chapitre par chapitre, jusqu'à l'examen blanc puis au concours.",
      },
      {
        num: "03",
        title: "Examens blancs chronométrés",
        desc: "Chaque mois, une épreuve en conditions réelles corrigée ligne par ligne avec l'élève.",
      },
      {
        num: "04",
        title: "Bilan mensuel aux parents",
        desc: "Un résumé WhatsApp simple : assiduité, progrès, points à travailler le mois suivant.",
      },
    ],
    portal: {
      title: "Espace parent, sans application à installer.",
      desc: "Chaque mois, vous recevez un message clair. Pas de tableau de bord compliqué — juste l'essentiel, sur WhatsApp.",
      bullets: [
        "Attendance hebdomadaire",
        "Note moyenne aux examens blancs",
        "Prochain chapitre au programme",
        "Réponse garantie sous 24 h",
      ],
    },
    testimonials: [
      {
        quote: "Ma fille est passée de 11 à 15,5 en maths en un trimestre. Le bilan WhatsApp mensuel nous a vraiment rassurés.",
        name: "Salma B.",
        role: "Mère d'une élève en 2ème Bac SM",
        city: "Casablanca, Casablanca",
      },
      {
        quote: "J'ai préparé le Goethe B2 en cinq mois, en soirée après le travail. J'ai eu mon certificat du premier coup.",
        name: "Youssef K.",
        role: "Élève · Goethe-Zertifikat B2",
        city: "Ain Chock, Casablanca",
      },
      {
        quote: "Groupes de 12, ça change tout. Mon fils pose enfin ses questions sans gêne et les examens blancs le stressent moins.",
        name: "Nadia E.",
        role: "Mère d'un élève en 1ère Bac",
        city: "Bournazel, Casablanca",
      },
    ],
  },
  faq: {
    eyebrow: "QUESTIONS FRÉQUENTES",
    title: "Les réponses avant même que vous demandiez.",
    subtitle: "Tarifs, rattrapage, effectifs, certifications : tout ce que les parents nous demandent le plus.",
    items: [
      {
        q: "Quel est le tarif mensuel, et y a-t-il un engagement annuel ?",
        a: "Non, aucun engagement annuel. Chaque module est payé mensuellement — de 380 à 560 MAD selon la matière. Le configurateur applique automatiquement −10 % à partir de deux modules et −15 % à partir de trois.",
      },
      {
        q: "Combien d'élèves par classe ?",
        a: "12 maximum, pour toutes les filières et tous les niveaux. C'est une limite ferme, pas une moyenne. Chaque élève passe un diagnostic individuel et travaille sur son propre plan.",
      },
      {
        q: "Mon enfant a pris du retard. Peut-il rattraper ?",
        a: "Oui. Le diagnostic initial identifie précisément les chapitres manquants. Nous construisons ensuite un plan de rattrapage daté, avec une séance de soutien ciblée chaque semaine jusqu'à la rentrée dans le niveau.",
      },
      {
        q: "Préparez-vous les certifications internationales ?",
        a: "Oui : Goethe-Zertifikat B1/B2 et telc pour l'allemand, IELTS Academic et TCF Canada. Chaque parcours inclut des mock exams chronométrés et un corrigé détaillé lors du bilan mensuel.",
      },
      {
        q: "Quels sont les créneaux disponibles ?",
        a: "Soir en semaine de 17h30 à 21h (lundi–jeudi), et samedi intensif de 09h à 17h. Le centre est ouvert 6j/7, de 09h à 21h.",
      },
      {
        q: "Comment suivez-vous les progrès de mon enfant ?",
        a: "Chaque mois, vous recevez sur WhatsApp un bilan court : assiduité, moyenne aux examens blancs, chapitre suivant et point d'attention. Vous pouvez aussi nous écrire à tout moment — réponse garantie sous 24 h.",
      },
    ],
    contactCta: "Une autre question ? Écrivez-nous sur WhatsApp",
  },
  finalCta: {
    eyebrow: "LA PLACE EST LIMITÉE À 12",
    title: "Commencez par 45 minutes. Le reste suivra.",
    desc: "Un diagnostic honnête, un plan daté, un tarif clair. Sans engagement, sans surprise.",
    cta: "Réserver mon diagnostic gratuit",
    secondary: "Explorer les programmes",
    note: "Réponse sous 24 h · Casablanca, Maroc",
  },
  footer: {
    tagline: "Academic precision, Moroccan craft. Depuis 2016 à Casablanca.",
    addressLabel: "Adresse",
    contactLabel: "Contact",
    hoursLabel: "Horaires",
    exploreLabel: "Explorer",
    legal: "© GPTARB. Tous droits réservés.",
    seo: "Préparation Bac Maroc · Allemand A1–B2 · IELTS · TCF Canada · Casablanca",
    backToTop: "Retour en haut",
  },
  whatsapp: {
    booking:
      "Bonjour GPTARB, je souhaite réserver mon diagnostic gratuit de 45 min.\nParcours : {track}\nNom : {name}\nTéléphone : {phone}",
    orientation:
      "Bonjour GPTARB, votre orientation m'a recommandé le module {code}.\nObjectif : {objective}\nCréneau : {schedule}\nTarif mensuel annoncé : {price} MAD.\nNom : {name}\nTéléphone : {phone}\nMerci de me confirmer la prochaine session.",
    program:
      "Bonjour GPTARB, je souhaite m'inscrire au programme {code} ({title}).\nCréneau souhaité : {schedule}\nNom : {name}\nTéléphone : {phone}\nMerci de me rappeler sous 24 h.",
    configurator:
      "Bonjour GPTARB, voici mon parcours composé :\n{modules}\nTotal mensuel estimé : {total} MAD · {hours} h/semaine\nCréneau : {schedule}\nNom : {name}\nTéléphone : {phone}",
    vault:
      "Bonjour GPTARB, je souhaite recevoir la ressource « {resource} ».\nNom : {name}\nTéléphone : {phone}\nMerci de me l'envoyer sur WhatsApp.",
    general: "Bonjour GPTARB, j'ai une question. Pouvez-vous me rappeler ?\nNom : {name}\nTéléphone : {phone}",
  },
};

export type Dictionary = typeof fr;

const en: Dictionary = {
  meta: {
    title: "GPTARB Academy — Languages & Bac Prep in Casablanca",
    description:
      "Moroccan Bac preparation and languages (German A1–B2, IELTS, TCF Canada) in Casablanca, Casablanca. Groups of 12 max, monthly timed mock exams, WhatsApp parent tracking. Free 45-min diagnostic.",
  },
  localeNames: { fr: "FR", ar: "عربي", en: "EN", de: "DE" },
  nav: {
    programs: "Programs",
    orientation: "Quick orientation",
    method: "Method",
    resources: "Free resources",
    faq: "FAQ",
    book: "Book my diagnostic",
    menu: "Open menu",
    close: "Close menu",
  },
  common: {
    free: "Free",
    min: "min",
    perMonth: "/ month",
    from: "From",
    hoursWeek: "h / week",
    maxStudents: "students max",
    viewProgram: "View program",
    noCommitment: "No annual commitment",
    name: "Full name",
    phone: "Phone",
    namePlaceholder: "Your first and last name",
    phonePlaceholder: "06xx xx xx xx",
    send: "Send",
    close: "Close",
    download: "Download",
    preview: "Preview",
    back: "Back",
    next: "Continue",
    step: "Step",
    of: "of",
    included: "Included",
    group: "Groups ≤ 12",
  },
  hero: {
    eyebrow: "CASABLANCA — ENROLLMENT OPEN",
    parentsLabel: "Parents · Grade 11 & 12",
    studentsLabel: "Students & young pros · Certifications",
    h1Line1: "Master a language.",
    h1Line2: "Earn your Bac distinction.",
    subParents:
      "For parents of Grade 11 & 12: classes capped at 12, timed mock exams and a monthly report on WhatsApp. No annual lock-in.",
    subStudents:
      "For you: German A1→B2, IELTS or TCF Canada. A dated plan, mock exams and evening/Saturday slots to reach certification faster.",
    pills: ["Groups ≤ 12 students", "Monthly mock exams", "No annual commitment"],
    card: {
      kicker: "LEVEL DIAGNOSTIC",
      title: "45 minutes to know exactly where you stand.",
      subtitle: "Pick your track. We'll call you on WhatsApp within 24 hours.",
      trackLabel: "Your track",
      tracks: [
        "German A1→B2 / Ausbildung",
        "IELTS / TCF Canada",
        "Grade 12 Bac SM · PC · SVT · Eco",
        "Grade 11 Regional Bac",
      ],
      cta: "Book my free diagnostic",
      footnote: "45 min · At the center or on WhatsApp · Zero commitment",
      privacy: "Your details stay with us. No spam, ever.",
    },
    scroll: "Explore",
  },
  proof: {
    kpis: [
      { value: 94, prefix: "", suffix: "%", label: "Distinction & High Distinction at the Bac" },
      { value: 12, prefix: "≤", suffix: "", label: "Students maximum per class" },
      { value: 45, prefix: "", suffix: " min", label: "Free level assessment" },
      { value: 6, prefix: "", suffix: "d/7", label: "Open 09:00–21:00" },
    ],
    marquee:
      "GOETHE GERMAN A1→B2 · IELTS ACADEMIC · TCF CANADA · GRADE 12 MATHS & PHYSICS · BIOLOGY BAC · ECONOMICS BAC · GRADE 11 REGIONAL · MOCK EXAMS · PARENT TRACKING · ",
  },
  orientation: {
    eyebrow: "QUICK ORIENTATION",
    title: "3 clicks. The right program. The right slot.",
    subtitle:
      "Answer three questions and get the exact module code, the MAD fee and an available slot — then open WhatsApp with the message already written.",
    steps: [
      {
        label: "Goal",
        title: "What are you aiming for?",
        hint: "One answer is enough.",
        options: [
          { id: "germany", label: "Study / Ausbildung in Germany", detail: "Goethe, telc, Ausbildung application" },
          { id: "immigration", label: "Immigration TCF / IELTS", detail: "Points for Canada or university" },
          { id: "bac", label: "Distinction at the national Bac", detail: "Grade 12 Maths, Physics, Biology, Eco" },
          { id: "regional", label: "Grade 11 Regional Bac", detail: "Build a solid base early" },
        ],
      },
      {
        label: "Level / Track",
        title: "Where are you today?",
        hint: "Be honest — it's free.",
        options: [
          { id: "debutant", label: "Beginner", detail: "Starting from zero or almost" },
          { id: "intermediaire", label: "Intermediate", detail: "I already have solid foundations" },
          { id: "sm_pc", label: "Maths / Physics", detail: "Science track, Grade 12" },
          { id: "svt_eco", label: "Biology / Economics", detail: "Grade 12 Biology or Economics" },
        ],
      },
      {
        label: "Schedule",
        title: "When can you come?",
        hint: "Both slots are open in September.",
        options: [
          { id: "evening", label: "Weekday evening", detail: "17:30–21:00, Monday to Thursday" },
          { id: "saturday", label: "Saturday intensive", detail: "09:00–17:00, once a week" },
        ],
      },
    ],
    result: {
      kicker: "YOUR RECOMMENDATION",
      title: "Here's your ideal program.",
      codeLabel: "Module code",
      hoursLabel: "Weekly hours",
      priceLabel: "Monthly fee",
      scheduleNote: "Slot confirmed during the diagnostic.",
      cta: "Book this module on WhatsApp",
      restart: "Start over",
      fineprint: "Monthly fee, paid monthly. No annual commitment.",
    },
  },
  programs: {
    eyebrow: "PROGRAMS",
    title: "Two paths. One standard of rigor.",
    subtitle:
      "Languages & certifications to move fast internationally. Bac support to secure your distinction. Same method, same small groups.",
    tabs: ["All (07)", "Languages & Certifications (03)", "Moroccan Bac Prep (04)"],
    card: {
      from: "from",
      hoursWeek: "h / week",
      group: "Group ≤ 12",
      enroll: "Choose this program",
      diagnostic: "Free diagnostic",
    },
    config: {
      eyebrow: "TUITION CONFIGURATOR",
      title: "Build your month. See the price live.",
      subtitle:
        "One, two or three modules. The discount applies automatically. You see the MAD total before you talk to anyone.",
      modulesTitle: "Modules",
      modulesHint: "Select 1 to 3 modules",
      scheduleTitle: "Your schedule",
      schedules: {
        evening: { label: "Weekday evening", detail: "17:30–21:00 · Mon–Thu" },
        saturday: { label: "Saturday intensive", detail: "09:00–17:00 · Once a week" },
      },
      summaryTitle: "Your plan",
      subtotal: "Subtotal",
      discount: "Multi-module discount",
      discountOne: "1 module · standard rate",
      discountTwo: "2 modules · −10%",
      discountThree: "3 modules · −15%",
      total: "Monthly total",
      hours: "Hours / week",
      save: "You save",
      cta: "Send my request on WhatsApp",
      empty: "Choose at least one module to see your price.",
      note: "Paid monthly. No hidden registration fees.",
      remove: "Remove",
    },
  },
  courses: {
    deA1B2: {
      title: "German A1 → B2 / Ausbildung",
      tag: "DE-A1B2 · Goethe & telc",
      desc: "From the first sentence to the Ausbildung file: grammar, speaking practice and interview simulation.",
    },
    goethe: {
      title: "Goethe-Zertifikat B1/B2 Prep",
      tag: "DE-B2+ · Certification",
      desc: "Timed exam papers, detailed feedback and an exam strategy to hit the required score first time.",
    },
    ielts: {
      title: "IELTS Academic",
      tag: "EN-IELTS · 6.5+",
      desc: "Listening, Reading, Writing and Speaking with full mock exams and individual feedback every week.",
    },
    tcf: {
      title: "TCF Canada",
      tag: "FR-TCF · Immigration",
      desc: "Comprehension, written and oral expression trained on the official format to maximize your points.",
    },
    maths: {
      title: "Grade 12 Maths (SM)",
      tag: "BAC-2SM · Sciences",
      desc: "Chapter-by-chapter review, problem-solving methods and corrected past papers from the Moroccan Bac.",
    },
    pc: {
      title: "Grade 12 Physics-Chemistry",
      tag: "BAC-2PC · Sciences",
      desc: "Guided theory and practical work, Bac-level exercises and preparation for monthly mock exams.",
    },
    svt: {
      title: "Grade 12 Biology (SVT)",
      tag: "BAC-2SVT · Sciences",
      desc: "Diagrams, key definitions and intensive practice on the last five years of past papers.",
    },
    eco: {
      title: "Grade 12 Economics",
      tag: "BAC-2ECO · Economics",
      desc: "Corrected essays and composite papers, with a clear method for structuring answers.",
    },
    francais: {
      title: "French Bac",
      tag: "BAC-FR · All tracks",
      desc: "Comprehension, commentary and writing — the key to gaining points in every track.",
    },
    regional: {
      title: "Grade 11 Regional Bac",
      tag: "BAC-1REG · Foundations",
      desc: "Build foundations early, close the gaps and enter Grade 12 with confidence.",
    },
  },
  vault: {
    eyebrow: "FREE RESOURCES",
    title: "The study vault. No paywall.",
    subtitle:
      "Corrected past papers and exam checklists used in our center. Leave your contact and we'll send the file to WhatsApp straight away.",
    gate: {
      title: "Unlock the resource",
      desc: "Your number is only used to send the file and answer your questions.",
      cta: "Send it on WhatsApp",
      note: "No commitment. No unsolicited newsletter.",
    },
    unlocked: {
      title: "You're all set.",
      desc: "The file is yours. You can also receive it on WhatsApp to open it on your phone.",
      download: "Download the file",
    },
    preview: "CONTENT PREVIEW",
    resources: [
      { id: "annales-maths", title: "Moroccan Bac Past Papers — Maths", detail: "SM · 5 corrected sessions", kind: "PDF · 24 pages" },
      { id: "annales-pc", title: "Moroccan Bac Past Papers — Physics", detail: "Sciences · Papers + solutions", kind: "PDF · 20 pages" },
      { id: "annales-svt", title: "Moroccan Bac Past Papers — Biology", detail: "Sciences · MCQs & essays", kind: "PDF · 18 pages" },
      { id: "annales-eco", title: "Moroccan Bac Past Papers — Economics", detail: "Eco · Corrected composites", kind: "PDF · 22 pages" },
      { id: "goethe-guide", title: "Goethe-Zertifikat B1/B2 Guide", detail: "Exam format + key vocabulary", kind: "PDF · 16 pages" },
      { id: "tcf-checklist", title: "TCF Canada Checklist", detail: "400 essential words + strategy", kind: "PDF · 12 pages" },
    ],
    file: {
      intro: "GPTARB Academy — free study resource",
      tip: "Tip: print this document and tick each item as you go.",
      footer: "Casablanca, Maroc · +212 6XX XXX XXX",
    },
  },
  method: {
    eyebrow: "THE GPTARB METHOD",
    title: "Four steps. Zero improvisation.",
    subtitle:
      "What sets us apart from informal home tutoring: every step is dated, measured and communicated to parents.",
    steps: [
      {
        num: "01",
        title: "Written & oral diagnostic",
        desc: "45 minutes to establish the real level, spot gaps and set an objective starting point.",
      },
      {
        num: "02",
        title: "Chapter-by-chapter dated plan",
        desc: "A clear reverse-planner, chapter by chapter, up to the mock exam and then the real one.",
      },
      {
        num: "03",
        title: "Timed mock exams",
        desc: "Every month, a real-condition paper corrected line by line with the student.",
      },
      {
        num: "04",
        title: "Monthly parent report",
        desc: "A short WhatsApp summary: attendance, progress, and what to work on next month.",
      },
    ],
    portal: {
      title: "A parent portal with nothing to install.",
      desc: "Each month you get one clear message. No complicated dashboard — just the essentials, on WhatsApp.",
      bullets: [
        "Weekly attendance",
        "Average score on mock exams",
        "Next chapter on the plan",
        "Reply guaranteed within 24 h",
      ],
    },
    testimonials: [
      {
        quote: "My daughter went from 11 to 15.5 in maths in one term. The monthly WhatsApp report really put us at ease.",
        name: "Salma B.",
        role: "Mother of a Grade 12 Maths student",
        city: "Casablanca, Casablanca",
      },
      {
        quote: "I prepared for Goethe B2 in five months, in the evening after work. I passed first time.",
        name: "Youssef K.",
        role: "Student · Goethe-Zertifikat B2",
        city: "Ain Chock, Casablanca",
      },
      {
        quote: "Twelve per class changes everything. My son finally asks questions without embarrassment and mock exams stress him less.",
        name: "Nadia E.",
        role: "Mother of a Grade 11 student",
        city: "Bournazel, Casablanca",
      },
    ],
  },
  faq: {
    eyebrow: "FREQUENT QUESTIONS",
    title: "Answers before you even ask.",
    subtitle: "Fees, catch-up classes, class size, certification: what parents ask us most.",
    items: [
      {
        q: "What's the monthly fee, and is there an annual commitment?",
        a: "None. Each module is paid monthly — from 380 to 560 MAD depending on the subject. The configurator automatically applies −10% from two modules and −15% from three.",
      },
      {
        q: "How many students per class?",
        a: "12 maximum, in every track and level. That's a hard limit, not an average. Every student takes an individual diagnostic and works on their own plan.",
      },
      {
        q: "My child is behind. Can they catch up?",
        a: "Yes. The initial diagnostic pinpoints the missing chapters. We then build a dated catch-up plan with one targeted support session per week until they rejoin their level.",
      },
      {
        q: "Do you prepare students for international certificates?",
        a: "Yes: Goethe-Zertifikat B1/B2 and telc for German, IELTS Academic and TCF Canada. Each path includes timed mock exams and a detailed review at the monthly report.",
      },
      {
        q: "What time slots are available?",
        a: "Weekday evenings 17:30–21:00 (Monday–Thursday), and Saturday intensive 09:00–17:00. The center is open 6 days a week, 09:00–21:00.",
      },
      {
        q: "How do you track my child's progress?",
        a: "Every month you get a short WhatsApp report: attendance, mock exam average, next chapter and one point to watch. You can also message us any time — reply guaranteed within 24 h.",
      },
    ],
    contactCta: "Another question? Message us on WhatsApp",
  },
  finalCta: {
    eyebrow: "ONLY 12 SEATS PER GROUP",
    title: "Start with 45 minutes. The rest will follow.",
    desc: "An honest diagnostic, a dated plan, a clear price. No commitment, no surprises.",
    cta: "Book my free diagnostic",
    secondary: "Explore programs",
    note: "Reply within 24 h · Casablanca, Maroc",
  },
  footer: {
    tagline: "Academic precision, Moroccan craft. In Casablanca since 2016.",
    addressLabel: "Address",
    contactLabel: "Contact",
    hoursLabel: "Hours",
    exploreLabel: "Explore",
    legal: "© GPTARB Academy. All rights reserved.",
    seo: "Moroccan Bac prep · German A1–B2 · IELTS · TCF Canada · Casablanca",
    backToTop: "Back to top",
  },
  whatsapp: {
    booking:
      "Hello GPTARB, I'd like to book my free 45-min diagnostic.\nTrack: {track}\nName: {name}\nPhone: {phone}",
    orientation:
      "Hello GPTARB, your orientation tool recommended module {code}.\nGoal: {objective}\nSchedule: {schedule}\nAdvertised monthly fee: {price} MAD.\nName: {name}\nPhone: {phone}\nPlease confirm the next session.",
    program:
      "Hello GPTARB, I'd like to enroll in {code} ({title}).\nPreferred schedule: {schedule}\nName: {name}\nPhone: {phone}\nPlease call me back within 24 h.",
    configurator:
      "Hello GPTARB, here's my custom plan:\n{modules}\nEstimated monthly total: {total} MAD · {hours} h/week\nSchedule: {schedule}\nName: {name}\nPhone: {phone}",
    vault:
      "Hello GPTARB, I'd like the resource \"{resource}\".\nName: {name}\nPhone: {phone}\nPlease send it on WhatsApp.",
    general: "Hello GPTARB, I have a question. Could you call me back?\nName: {name}\nPhone: {phone}",
  },
};

const de: Dictionary = {
  meta: {
    title: "GPTARB — Sprachen & Bac-Vorbereitung in Casablanca",
    description:
      "Marokkanische Bac-Vorbereitung und Sprachen (Deutsch A1–B2, IELTS, TCF Canada) in Casablanca, Casablanca. Gruppen maximal 12, monatliche Probeklausuren, WhatsApp-Berichte für Eltern. 45-Min-Diagnose gratis.",
  },
  localeNames: { fr: "FR", ar: "عربي", en: "EN", de: "DE" },
  nav: {
    programs: "Programme",
    orientation: "Schnellberatung",
    method: "Methode",
    resources: "Gratis Material",
    faq: "FAQ",
    book: "Diagnose buchen",
    menu: "Menü öffnen",
    close: "Menü schließen",
  },
  common: {
    free: "Gratis",
    min: "Min.",
    perMonth: "/ Monat",
    from: "Ab",
    hoursWeek: "Std. / Woche",
    maxStudents: "Teilnehmer max.",
    viewProgram: "Programm ansehen",
    noCommitment: "Keine Jahresbindung",
    name: "Vollständiger Name",
    phone: "Telefon",
    namePlaceholder: "Vor- und Nachname",
    phonePlaceholder: "06xx xx xx xx",
    send: "Senden",
    close: "Schließen",
    download: "Herunterladen",
    preview: "Vorschau",
    back: "Zurück",
    next: "Weiter",
    step: "Schritt",
    of: "von",
    included: "Enthalten",
    group: "Gruppen ≤ 12",
  },
  hero: {
    eyebrow: "CASABLANCA — ANMELDUNG OFFEN",
    parentsLabel: "Eltern · Klasse 11 & 12",
    studentsLabel: "Schüler & Berufstätige · Zertifikate",
    h1Line1: "Eine Sprache meistern.",
    h1Line2: "Das Bac mit Auszeichnung bestehen.",
    subParents:
      "Für Eltern von Klasse 11 & 12: Gruppen mit maximal 12, zeitlich begrenzte Probeklausuren und ein monatlicher Bericht per WhatsApp. Keine Jahresbindung.",
    subStudents:
      "Für Sie: Deutsch A1→B2, IELTS oder TCF Canada. Ein datierter Plan, Mock exams und Abend-/Samstagskurse für ein schnelles Zertifikat.",
    pills: ["Gruppen ≤ 12 Teilnehmer", "Monatliche Probeklausuren", "Keine Jahresbindung"],
    card: {
      kicker: "NIVEAU-DIAGNOSE",
      title: "45 Minuten, um genau zu wissen, wo Sie stehen.",
      subtitle: "Wählen Sie Ihren Kurs. Wir rufen Sie innerhalb von 24 h auf WhatsApp an.",
      trackLabel: "Ihr Kurs",
      tracks: [
        "Deutsch A1→B2 / Ausbildung",
        "IELTS / TCF Canada",
        "Bac Klasse 12 SM · PC · SVT · Éco",
        "Regional-Bac Klasse 11",
      ],
      cta: "Gratis Diagnose buchen",
      footnote: "45 Min. · Im Zentrum oder per WhatsApp · Ohne Verpflichtung",
      privacy: "Ihre Daten bleiben bei uns. Kein Spam, versprochen.",
    },
    scroll: "Entdecken",
  },
  proof: {
    kpis: [
      { value: 94, prefix: "", suffix: "%", label: "Gute & sehr gute Abschlüsse am Bac" },
      { value: 12, prefix: "≤", suffix: "", label: "Teilnehmer pro Klasse maximal" },
      { value: 45, prefix: "", suffix: " Min.", label: "Niveaubestimmung gratis" },
      { value: 6, prefix: "", suffix: "T/7", label: "Geöffnet 09–21 Uhr" },
    ],
    marquee:
      "GOETHE DEUTSCH A1→B2 · IELTS ACADEMIC · TCF CANADA · BAC MATHE & PHYSIK Klasse 12 · BIOLOGIE BAC · WIRTSCHAFTS-BAC · REGIONAL-BAC KLASSE 11 · PROBEKLAUSUREN · ELTERNTRACKING · ",
  },
  orientation: {
    eyebrow: "SCHNELLBERATUNG",
    title: "3 Klicks. Das richtige Programm. Der richtige Termin.",
    subtitle:
      "Drei Fragen, und Sie erhalten den exakten Modulcode, die MAD-Gebühr und einen freien Termin — danach öffnet sich WhatsApp mit dem fertigen Text.",
    steps: [
      {
        label: "Ziel",
        title: "Was möchten Sie erreichen?",
        hint: "Eine Antwort genügt.",
        options: [
          { id: "germany", label: "Studium / Ausbildung in Deutschland", detail: "Goethe, telc, Ausbildungsunterlagen" },
          { id: "immigration", label: "Einwanderung TCF / IELTS", detail: "Punkte für Kanada oder Universität" },
          { id: "bac", label: "Auszeichnung im nationalen Bac", detail: "Klasse 12 Mathe, Physik, Bio, Éco" },
          { id: "regional", label: "Regional-Bac Klasse 11", detail: "Früh ein Fundament legen" },
        ],
      },
      {
        label: "Niveau / Fach",
        title: "Wo stehen Sie heute?",
        hint: "Seien Sie ehrlich — es ist gratis.",
        options: [
          { id: "debutant", label: "Anfänger", detail: "Ich beginne bei Null oder fast" },
          { id: "intermediaire", label: "Fortgeschritten", detail: "Ich habe schon solide Grundlagen" },
          { id: "sm_pc", label: "Mathe / Physik", detail: "Naturwissenschaften, Klasse 12" },
          { id: "svt_eco", label: "Bio / Wirtschaft", detail: "Klasse 12 Bio oder Wirtschaft" },
        ],
      },
      {
        label: "Termin",
        title: "Wann können Sie kommen?",
        hint: "Beide Termine sind im September frei.",
        options: [
          { id: "evening", label: "Abends unter der Woche", detail: "17:30–21:00, Montag bis Donnerstag" },
          { id: "saturday", label: "Samstag intensiv", detail: "09:00–17:00, einmal pro Woche" },
        ],
      },
    ],
    result: {
      kicker: "IHRE EMPFEHLUNG",
      title: "Das ist Ihr ideales Programm.",
      codeLabel: "Modulcode",
      hoursLabel: "Wochenstunden",
      priceLabel: "Monatsgebühr",
      scheduleNote: "Termin wird bei der Diagnose bestätigt.",
      cta: "Modul auf WhatsApp buchen",
      restart: "Neu beginnen",
      fineprint: "Monatliche Zahlung. Keine Jahresbindung.",
    },
  },
  programs: {
    eyebrow: "PROGRAMME",
    title: "Zwei Wege. Ein Qualitätsanspruch.",
    subtitle:
      "Sprachen & Zertifikate für den schnellen Weg ins Ausland. Bac-Vorbereitung für die gesicherte Auszeichnung. Gleiche Methode, kleine Gruppen.",
    tabs: ["Alle (07)", "Sprachen & Zertifikate (03)", "Marokkanisches Bac (04)"],
    card: {
      from: "ab",
      hoursWeek: "Std. / Woche",
      group: "Gruppe ≤ 12",
      enroll: "Programm wählen",
      diagnostic: "Diagnose gratis",
    },
    config: {
      eyebrow: "GEBÜREN-RECHNER",
      title: "Stellen Sie Ihren Monat zusammen – Preis live.",
      subtitle:
        "Ein, zwei oder drei Module. Der Rabatt wird automatisch berechnet. Sie sehen die MAD-Summe, bevor Sie jemanden anschreiben.",
      modulesTitle: "Module",
      modulesHint: "Wählen Sie 1 bis 3 Module",
      scheduleTitle: "Ihr Termin",
      schedules: {
        evening: { label: "Abends unter der Woche", detail: "17:30–21:00 · Mo–Do" },
        saturday: { label: "Samstag intensiv", detail: "09:00–17:00 · einmal pro Woche" },
      },
      summaryTitle: "Ihr Plan",
      subtotal: "Zwischensumme",
      discount: "Mehr-Modul-Rabatt",
      discountOne: "1 Modul · Normalpreis",
      discountTwo: "2 Module · −10 %",
      discountThree: "3 Module · −15 %",
      total: "Gesamt pro Monat",
      hours: "Std. / Woche",
      save: "Sie sparen",
      cta: "Anfrage auf WhatsApp senden",
      empty: "Wählen Sie mindestens ein Modul, um den Preis zu sehen.",
      note: "Monatliche Zahlung. Keine versteckten Anmeldegebühren.",
      remove: "Entfernen",
    },
  },
  courses: {
    deA1B2: {
      title: "Deutsch A1 → B2 / Ausbildung",
      tag: "DE-A1B2 · Goethe & telc",
      desc: "Vom ersten Satz bis zur Ausbildungsakte: Grammatik, Sprechpraxis und Gesprächssimulation.",
    },
    goethe: {
      title: "Goethe-Zertifikat B1/B2 Vorbereitung",
      tag: "DE-B2+ · Zertifikat",
      desc: "Zeitbegrenzte Klausuren, ausführliche Korrekturen und eine Prüfungsstrategie für den ersten Anlauf.",
    },
    ielts: {
      title: "IELTS Academic",
      tag: "EN-IELTS · 6,5+",
      desc: "Listening, Reading, Writing und Speaking mit vollständigen Mock exams und wöchentlichem Einzel-Feedback.",
    },
    tcf: {
      title: "TCF Canada",
      tag: "FR-TCF · Einwanderung",
      desc: "Verstehen, schriftlicher und mündlicher Ausdruck im offiziellen Format trainiert – für maximale Punkte.",
    },
    maths: {
      title: "Mathematik Bac Klasse 12 (SM)",
      tag: "BAC-2SM · Naturwissenschaften",
      desc: "Kapitel für Kapitel, Lösungswege und korrigierte Prüfungen des marokkanischen Bac.",
    },
    pc: {
      title: "Physik-Chemie Bac Klasse 12",
      tag: "BAC-2PC · Naturwissenschaften",
      desc: "Theorie und geführte Übungen, Aufgaben auf Bac-Niveau und Vorbereitung auf Probeklausuren.",
    },
    svt: {
      title: "Biologie Bac Klasse 12 (SVT)",
      tag: "BAC-2SVT · Naturwissenschaften",
      desc: "Skizzen, Schlüsselbegriffe und intensives Üben mit Prüfungen der letzten fünf Jahre.",
    },
    eco: {
      title: "Wirtschaft Bac Klasse 12",
      tag: "BAC-2ECO · Wirtschaft",
      desc: "Korrigierte Abhandlungen und Verbundaufgaben mit klarer Methode zum Strukturieren von Antworten.",
    },
    francais: {
      title: "Französisch Bac",
      tag: "BAC-FR · Alle Fächer",
      desc: "Verstehen, Kommentar und schriftlicher Ausdruck – der Schlüssel für Punkte in jedem Fach.",
    },
    regional: {
      title: "Regional-Bac Klasse 11",
      tag: "BAC-1REG · Fundament",
      desc: "Früh Grundlagen legen, Lücken schließen und sicher in Klasse 12 starten.",
    },
  },
  vault: {
    eyebrow: "GRATIS MATERIAL",
    title: "Das Lernarchiv. Ohne Bezahlschranke.",
    subtitle:
      "Korrigierte Altklausuren und Prüfungs-Checklisten aus unserem Zentrum. Hinterlassen Sie Ihre Kontaktdaten – wir senden die Datei sofort per WhatsApp.",
    gate: {
      title: "Datei freischalten",
      desc: "Ihre Nummer nutzen wir nur, um Ihnen die Datei zu senden und Fragen zu beantworten.",
      cta: "Auf WhatsApp erhalten",
      note: "Ohne Verpflichtung. Kein unerwünschter Newsletter.",
    },
    unlocked: {
      title: "Alles bereit.",
      desc: "Die Datei gehört Ihnen. Sie können sie auch per WhatsApp auf dem Handlung öffnen.",
      download: "Datei herunterladen",
    },
    preview: "INHALTSVORSCHAU",
    resources: [
      { id: "annales-maths", title: "Marokko Bac Altklausuren — Mathe", detail: "SM · 5 korrigierte Klausuren", kind: "PDF · 24 Seiten" },
      { id: "annales-pc", title: "Marokko Bac Altklausuren — Physik", detail: "Naturw. · Aufgaben + Lösungen", kind: "PDF · 20 Seiten" },
      { id: "annales-svt", title: "Marokko Bac Altklausuren — Bio", detail: "Naturw. · Multiple Choice & Aufsätze", kind: "PDF · 18 Seiten" },
      { id: "annales-eco", title: "Marokko Bac Altklausuren — Wirtschaft", detail: "Éco · Korrigierte Verbundaufgaben", kind: "PDF · 22 Seiten" },
      { id: "goethe-guide", title: "Goethe-Zertifikat B1/B2 Guide", detail: "Prüfungsformat + Schlüsselvokabular", kind: "PDF · 16 Seiten" },
      { id: "tcf-checklist", title: "TCF Canada Checkliste", detail: "400 wichtige Wörter + Strategie", kind: "PDF · 12 Seiten" },
    ],
    file: {
      intro: "GPTARB — kostenlose Lernressource",
      tip: "Tipp: Drucken Sie das Dokument aus und haken Sie jeden Punkt ab.",
      footer: "Casablanca, Maroc · +212 6XX XXX XXX",
    },
  },
  method: {
    eyebrow: "DIE GPTARB METHODE",
    title: "Vier Schritte. Keine Improvisation.",
    subtitle:
      "Was uns vom informellen Nachhilfeunterricht unterscheidet: jeder Schritt ist datiert, gemessen und den Eltern mitgeteilt.",
    steps: [
      {
        num: "01",
        title: "Schriftliche & mündliche Diagnose",
        desc: "45 Minuten, um das echte Niveau festzustellen, Lücken zu finden und einen klaren Startpunkt zu setzen.",
      },
      {
        num: "02",
        title: "Datierter Plan pro Kapitel",
        desc: "Ein klarer Rückwärtsplan, Kapitel für Kapitel, bis zur Probeklausur und dann zur echten Prüfung.",
      },
      {
        num: "03",
        title: "Zeitbegrenzte Probeklausuren",
        desc: "Jeden Monat eine Klausur unter Realbedingungen, Zeile für Zeile mit dem Schüler korrigiert.",
      },
      {
        num: "04",
        title: "Monatlicher Elternbericht",
        desc: "Eine kurze WhatsApp-Nachricht: Anwesenheit, Fortschritt und das Thema für den nächsten Monat.",
      },
    ],
    portal: {
      title: "Elternbereich – nichts zu installieren.",
      desc: "Jeden Monat eine klare Nachricht. Kein kompliziertes Dashboard – nur das Wesentliche, auf WhatsApp.",
      bullets: [
        "Wöchentliche Anwesenheit",
        "Durchschnitt in Probeklausuren",
        "Nächstes Kapitel im Plan",
        "Antwort innerhalb von 24 h garantiert",
      ],
    },
    testimonials: [
      {
        quote: "Meine Tochter ist in einem Quartal von 11 auf 15,5 in Mathe gekommen. Der monatliche WhatsApp-Bericht hat uns sehr beruhigt.",
        name: "Salma B.",
        role: "Mutter einer Schülerin, Klasse 12 SM",
        city: "Casablanca, Casablanca",
      },
      {
        quote: "Ich habe das Goethe B2 in fünf Monaten vorbereitet, abends nach der Arbeit. Beim ersten Anlauf bestanden.",
        name: "Youssef K.",
        role: "Schüler · Goethe-Zertifikat B2",
        city: "Ain Chock, Casablanca",
      },
      {
        quote: "Zwölf pro Klasse macht einen großen Unterschied. Mein Sohn traut sich endlich zu fragen und Probeklausuren stressen ihn weniger.",
        name: "Nadia E.",
        role: "Mutter eines Schülers, Klasse 11",
        city: "Bournazel, Casablanca",
      },
    ],
  },
  faq: {
    eyebrow: "HÄUFIGE FRAGEN",
    title: "Antworten, bevor Sie überhaupt fragen.",
    subtitle: "Gebühren, Aufholunterricht, Klassengröße, Zertifikate: das fragen uns Eltern am häufigsten.",
    items: [
      {
        q: "Wie hoch ist die Monatsgebühr, gibt es eine Jahresbindung?",
        a: "Nein, keine Jahresbindung. Jedes Modul wird monatlich bezahlt – je nach Fach 380 bis 560 MAD. Der Rechner wendet ab zwei Modulen automatisch −10 % und ab drei Modulen −15 % an.",
      },
      {
        q: "Wie viele Schüler sind pro Klasse?",
        a: "Maximal 12, in jedem Fach und jedem Niveau. Das ist eine harte Grenze, kein Durchschnitt. Jede Schülerin, jeder Schüler macht eine individuelle Diagnose und arbeitet nach einem eigenen Plan.",
      },
      {
        q: "Mein Kind hinkt hinterher. Kann es aufholen?",
        a: "Ja. Die Eingangsdiagnose benennt die fehlenden Kapitel genau. Danach erstellen wir einen datierten Aufholplan mit einer gezielten Förderstunde pro Woche, bis das Niveau wieder erreicht ist.",
      },
      {
        q: "Bereiten Sie auf internationale Zertifikate vor?",
        a: "Ja: Goethe-Zertifikat B1/B2 und telc für Deutsch, IELTS Academic und TCF Canada. Jeder Kurs enthält zeitbegrenzte Mock exams und eine ausführliche Besprechung im Monatsbericht.",
      },
      {
        q: "Welche Termine sind verfügbar?",
        a: "Abends unter der Woche 17:30–21:00 (Montag–Donnerstag) und samstags intensiv 09:00–17:00. Das Zentrum ist 6 Tage pro Woche geöffnet, 09:00–21:00.",
      },
      {
        q: "Wie verfolgen Sie den Fortschritt meines Kindes?",
        a: "Jeden Monat erhalten Sie per WhatsApp einen kurzen Bericht: Anwesenheit, Durchschnitt in Probeklausuren, nächstes Kapitel und einen Punkt zur Beobachtung. Sie können uns jederzeit schreiben – Antwort binnen 24 h garantiert.",
      },
    ],
    contactCta: "Noch eine Frage? Schreiben Sie uns auf WhatsApp",
  },
  finalCta: {
    eyebrow: "NUR 12 PLÄTZE PRO GRUPPE",
    title: "Beginnen Sie mit 45 Minuten. Der Rest folgt.",
    desc: "Eine ehrliche Diagnose, ein datierter Plan, ein klarer Preis. Ohne Verpflichtung, ohne Überraschungen.",
    cta: "Gratis Diagnose buchen",
    secondary: "Programme entdecken",
    note: "Antwort binnen 24 h · Casablanca, Maroc",
  },
  footer: {
    tagline: "Akademische Präzision, marokkanisches Handwerk. Seit 2016 in Casablanca.",
    addressLabel: "Adresse",
    contactLabel: "Kontakt",
    hoursLabel: "Öffnungszeiten",
    exploreLabel: "Entdecken",
    legal: "© GPTARB. Alle Rechte vorbehalten.",
    seo: "Bac-Vorbereitung Marokko · Deutsch A1–B2 · IELTS · TCF Canada · Casablanca",
    backToTop: "Nach oben",
  },
  whatsapp: {
    booking:
      "Guten Tag GPTARB, ich möchte meine kostenlose 45-Min-Diagnose buchen.\nKurs: {track}\nName: {name}\nTelefon: {phone}",
    orientation:
      "Guten Tag GPTARB, Ihre Beratung hat mir Modul {code} empfohlen.\nZiel: {objective}\nTermin: {schedule}\nAngekündigte Monatsgebühr: {price} MAD.\nName: {name}\nTelefon: {phone}\nBitte bestätigen Sie den nächsten Termin.",
    program:
      "Guten Tag GPTARB, ich möchte mich für {code} ({title}) anmelden.\nGewünschter Termin: {schedule}\nName: {name}\nTelefon: {phone}\nBitte rufen Sie mich binnen 24 h zurück.",
    configurator:
      "Guten Tag GPTARB, hier ist mein zusammengestellter Plan:\n{modules}\nGeschätzte Monatssumme: {total} MAD · {hours} Std./Woche\nTermin: {schedule}\nName: {name}\nTelefon: {phone}",
    vault:
      "Guten Tag GPTARB, ich möchte die Ressource \"{resource}\" erhalten.\nName: {name}\nTelefon: {phone}\nBitte senden Sie sie auf WhatsApp.",
    general: "Guten Tag GPTARB, ich habe eine Frage. Könnten Sie mich zurückrufen?\nName: {name}\nTelefon: {phone}",
  },
};

const ar: Dictionary = {
  meta: {
    title: "GPTARB أكاديمية — اللغات والتحضير للبكالوريا بالدار البيضاء",
    description:
      "تحضير البكالوريا المغربية واللغات (الألمانية A1–B2، IELTS، TCF كندا) في المعاريف، الدار البيضاء. مجموعات لا تتجاوز 12، اختبارات تجريبية شهرية، متابعة أولياء الأمور عبر واتساب. تشخيص مجاني 45 دقيقة.",
  },
  localeNames: { fr: "FR", ar: "عربي", en: "EN", de: "DE" },
  nav: {
    programs: "البرامج",
    orientation: "توجيه سريع",
    method: "المنهجية",
    resources: "موارد مجانية",
    faq: "الأسئلة الشائعة",
    book: "احجز تشخيصك",
    menu: "افتح القائمة",
    close: "أغلق القائمة",
  },
  common: {
    free: "مجاني",
    min: "دقيقة",
    perMonth: "/ شهر",
    from: "ابتداءً من",
    hoursWeek: "ساعة / أسبوع",
    maxStudents: "تلاميذ كحد أقصى",
    viewProgram: "اطّلع على البرنامج",
    noCommitment: "بدون التزام سنوي",
    name: "الاسم الكامل",
    phone: "الهاتف",
    namePlaceholder: "الاسم واللقب",
    phonePlaceholder: "06xx xx xx xx",
    send: "إرسال",
    close: "إغلاق",
    download: "تنزيل",
    preview: "معاينة",
    back: "رجوع",
    next: "متابعة",
    step: "الخطوة",
    of: "من",
    included: "مشمول",
    group: "مجموعات ≤ 12",
  },
  hero: {
    eyebrow: "الدار البيضاء · المعاريف — التسجيل مفتوح",
    parentsLabel: "الأولياء · البكالوريا 1 و2",
    studentsLabel: "التلاميذ والشباب · الشهادات",
    h1Line1: "أتقن لغة.",
    h1Line2: "وانل درجة الشرف في البكالوريا.",
    subParents:
      "لأولياء تلاميذ السنة الأولى والثانية بكالوريا: مجموعات لا تتجاوز 12، اختبارات تجريبية موقوتة، وتقرير شهري عبر واتساب. بدون أي التزام سنوي.",
    subStudents:
      "من أجلك: ألمانية A1→B2، IELTS أو TCF كندا. خطة مؤرخة، اختبارات تجريبية، وحصص مسائية ويوم السبت للوصول السريع إلى الشهادة.",
    pills: ["مجموعات ≤ 12 تلميذاً", "اختبارات تجريبية شهرية", "بدون التزام سنوي"],
    card: {
      kicker: "تشخيص المستوى",
      title: "45 دقيقة لتعرف بالضبط أين تقف.",
      subtitle: "اختر مسارك. نتصل بك على واتساب خلال 24 ساعة.",
      trackLabel: "مسارك",
      tracks: [
        "الألمانية A1→B2 / Ausbildung",
        "IELTS / TCF كندا",
        "البكالوريا 2 SM · PC · SVT · اقتصاد",
        "البكالوريا الجهوية 1",
      ],
      cta: "احجز تشخيصك المجاني",
      footnote: "45 دقيقة · بالمركز أو عبر واتساب · بدون التزام",
      privacy: "بياناتك تبقى لدينا. لا رسائل مزعجة، أبداً.",
    },
    scroll: "اكتشف",
  },
  proof: {
    kpis: [
      { value: 94, prefix: "", suffix: "%", label: "درجة حسن وجميل جدا في البكالوريا" },
      { value: 12, prefix: "≤", suffix: "", label: "تلاميذ كحد أقصى في القسم" },
      { value: 45, prefix: "", suffix: " د", label: "تقييم المستوى مجاناً" },
      { value: 6, prefix: "", suffix: "أيام/7", label: "مفتوح من 09 إلى 21" },
    ],
    marquee:
      "الألمانية غوته A1→B2 · IELTS ACADEMIC · TCF كندا · بكالوريا 2 رياضيات وفيزياء · بكالوريا SVT · بكالوريا اقتصاد · بكالوريا جهوية 1 · اختبارات تجريبية · متابعة الأولياء · ",
  },
  orientation: {
    eyebrow: "توجيه سريع",
    title: "3 نقرات. البرنامج المناسب. الوقت المناسب.",
    subtitle:
      "أجب عن ثلاثة أسئلة لتحصل على رمز الوحدة الدقيق والرسوم بالدرهم والوقت المتاح — ثم يفتح واتساب برسالة مكتوبة مسبقاً.",
    steps: [
      {
        label: "الهدف",
        title: "ما الذي تسعى إليه؟",
        hint: "إجابة واحدة تكفي.",
        options: [
          { id: "germany", label: "الدراسة / Ausbildung في ألمانيا", detail: "غوته، telc، ملف التكوين المهني" },
          { id: "immigration", label: "الهجرة TCF / IELTS", detail: "نقاط لكندا أو للجامعة" },
          { id: "bac", label: "درجة الشرف في البكالوريا الوطنية", detail: "الرياضيات، الفيزياء، SVT، الاقتصاد" },
          { id: "regional", label: "البكالوريا الجهوية 1", detail: "أسس متينة منذ السنة الأولى" },
        ],
      },
      {
        label: "المستوى / المسار",
        title: "أين أنت اليوم؟",
        hint: "كن صادقاً — إنه مجاني.",
        options: [
          { id: "debutant", label: "مبتدئ", detail: "أبدأ من الصفر أو تقريباً" },
          { id: "intermediaire", label: "متوسط", detail: "لدي أساس متين بالفعل" },
          { id: "sm_pc", label: "علوم رياضيات / فيزياء", detail: "البكالوريا العلمية 2" },
          { id: "svt_eco", label: "SVT / اقتصاد", detail: "البكالوريا 2 SVT أو اقتصاد" },
        ],
      },
      {
        label: "الوقت",
        title: "متى يمكنك الحضور؟",
        hint: "كلا الوقتين متاحان في شتنبر.",
        options: [
          { id: "evening", label: "مساء أيام الأسبوع", detail: "17:30 – 21:00، من الاثنين إلى الخميس" },
          { id: "saturday", label: "سبت مكثف", detail: "09:00 – 17:00، مرة أسبوعياً" },
        ],
      },
    ],
    result: {
      kicker: "توصيتك",
      title: "إليك البرنامج الأنسب لك.",
      codeLabel: "رمز الوحدة",
      hoursLabel: "الساعات الأسبوعية",
      priceLabel: "الرسوم الشهرية",
      scheduleNote: "يُأكد الوقت خلال التشخيص.",
      cta: "احجز هذه الوحدة على واتساب",
      restart: "ابدأ من جديد",
      fineprint: "رسوم شهرية تُدفع شهرياً. بدون التزام سنوي.",
    },
  },
  programs: {
    eyebrow: "البرامج",
    title: "مساران. مستوى صرامة واحد.",
    subtitle:
      "لغات وشهادات للانطلاق سريعاً نحو الخارج، ودعم البكالوريا لضمان درجة الشرف. نفس المنهجية، ومجموعات صغيرة.",
    tabs: ["الكل (07)", "اللغات والشهادات (03)", "تحضير البكالوريا المغربية (04)"],
    card: {
      from: "ابتداءً من",
      hoursWeek: "ساعة / أسبوع",
      group: "مجموعة ≤ 12",
      enroll: "اختر هذا البرنامج",
      diagnostic: "تشخيص مجاني",
    },
    config: {
      eyebrow: "حاسبة الرسوم",
      title: "ركّب شهرك، والسعر أمامك مباشرة.",
      subtitle:
        "وحدة واحدة أو اثنتان أو ثلاث. يُطبق الخصم تلقائياً. ترى المبلغ بالدرهم قبل أن تتحدث مع أي أحد.",
      modulesTitle: "الوحدات",
      modulesHint: "اختر من 1 إلى 3 وحدات",
      scheduleTitle: "وقتك",
      schedules: {
        evening: { label: "مساء أيام الأسبوع", detail: "17:30 – 21:00 · الاثنين–الخميس" },
        saturday: { label: "سبت مكثف", detail: "09:00 – 17:00 · مرة أسبوعياً" },
      },
      summaryTitle: "خطتك",
      subtotal: "المجموع الفرعي",
      discount: "خصم تعدد الوحدات",
      discountOne: "وحدة واحدة · السعر العادي",
      discountTwo: "وحدتان · −10%",
      discountThree: "3 وحدات · −15%",
      total: "المجموع الشهري",
      hours: "ساعة / أسبوع",
      save: "وفّرت",
      cta: "أرسل طلبك على واتساب",
      empty: "اختر وحدة واحدة على الأقل لعرض السعر.",
      note: "الدفع شهرياً. لا رسوم تسجيل مخفية.",
      remove: "إزالة",
    },
  },
  courses: {
    deA1B2: {
      title: "الألمانية A1 → B2 / Ausbildung",
      tag: "DE-A1B2 · غوته و telc",
      desc: "من أول جملة إلى ملف التكوين المهني: القواعد، التحدث، ومحاكاة مقابلة العمل.",
    },
    goethe: {
      title: "التحضير لشهادة غوته B1/B2",
      tag: "DE-B2+ · شهادة",
      desc: "اختبارات موقوتة، تصحيح مفصل، واستراتيجية اختبار للوصول إلى الدرجة المطلوبة من المحاولة الأولى.",
    },
    ielts: {
      title: "IELTS Academic",
      tag: "EN-IELTS · 6.5+",
      desc: "الاستماع والقراءة والكتابة والمحادثة مع اختبارات تجريبية كاملة وملاحظات فردية أسبوعياً.",
    },
    tcf: {
      title: "TCF كندا",
      tag: "FR-TCF · الهجرة",
      desc: "الفهم والتعبير الكتابي والشفوي وفق الشكل الرسمي لتعظيم نقاطك.",
    },
    maths: {
      title: "الرياضيات بكالوريا 2 SM",
      tag: "BAC-2SM · علوم",
      desc: "مراجعة فصل بفصل، طرق حل، وامتحانات مصححة من البكالوريا المغربية.",
    },
    pc: {
      title: "الفيزياء والكيمياء بكالوريا 2",
      tag: "BAC-2PC · علوم",
      desc: "دروس وتطبيقات موجهة، تمارين بمستوى البكالوريا، وتحضير للاختبارات التجريبية.",
    },
    svt: {
      title: "علوم الحياة والأرض بكالوريا 2",
      tag: "BAC-2SVT · علوم",
      desc: "رسوم و تعريفات أساسية وتدريب مكثف على امتحانات السنوات الخمس الماضية.",
    },
    eco: {
      title: "الاقتصاد بكالوريا 2",
      tag: "BAC-2ECO · اقتصاد",
      desc: "مقالات وتراكيب مصححة، مع طريقة واضحة لبناء الإجابات.",
    },
    francais: {
      title: "الفرنسية للبكالوريا",
      tag: "BAC-FR · كل المسارات",
      desc: "الفهم والتعليق والتعبير الكتابي: مفتاح اكتساب النقاط في كل المسارات.",
    },
    regional: {
      title: "البكالوريا الجهوية 1",
      tag: "BAC-1REG · الأسس",
      desc: "بناء الأساس مبكراً، سد الثغرات، والدخول إلى السنة الثانية بثقة.",
    },
  },
  vault: {
    eyebrow: "موارد مجانية",
    title: "خزانة المذاكرة. بلا بوابة دفع.",
    subtitle:
      "امتحانات مصححة وقوائم تحقق من الاختبارات مستعملة في مركزنا. اترك بياناتك ونرسل لك الملف فوراً على واتساب.",
    gate: {
      title: "فتح المورد",
      desc: "رقمك يُستخدم فقط لإرسال الملف والرد على أسئلتك.",
      cta: "استلمه على واتساب",
      note: "بدون التزام. لا نشرات غير مرغوب بها.",
    },
    unlocked: {
      title: "كل شيء جاهز.",
      desc: "الملف لك. يمكنك أيضاً استلامه على واتساب لفتحه على هاتفك.",
      download: "تنزيل الملف",
    },
    preview: "معاينة المحتوى",
    resources: [
      { id: "annales-maths", title: "امتحانات البكالوريا المغربية — الرياضيات", detail: "SM · 5 دورات مصححة", kind: "PDF · 24 صفحة" },
      { id: "annales-pc", title: "امتحانات البكالوريا — الفيزياء والكيمياء", detail: "علوم · مواضيع وحلول", kind: "PDF · 20 صفحة" },
      { id: "annales-svt", title: "امتحانات البكالوريا — SVT", detail: "علوم · أسئلة ومقالات", kind: "PDF · 18 صفحة" },
      { id: "annales-eco", title: "امتحانات البكالوريا — الاقتصاد", detail: "اقتصاد · تراكيب مصححة", kind: "PDF · 22 صفحة" },
      { id: "goethe-guide", title: "دليل شهادة غوته B1/B2", detail: "شكل الاختبار + مفردات أساسية", kind: "PDF · 16 صفحة" },
      { id: "tcf-checklist", title: "قائمة تحقق TCF كندا", detail: "400 كلمة أساسية + استراتيجية", kind: "PDF · 12 صفحة" },
    ],
    file: {
      intro: "GPTARB أكاديمية — مورد دراسي مجاني",
      tip: "نصيحة: اطبع هذا المستند وضع علامة على كل نقطة أثناء تقدمك.",
      footer: "بولفار زركتوني، المعاريف، الدار البيضاء · +212 6XX XXX XXX",
    },
  },
  method: {
    eyebrow: "منهجية GPTARB",
    title: "أربع خطوات. بلا ارتجال.",
    subtitle:
      "ما يميزنا عن الدروس الخصوصية العشوائية: كل خطوة مؤرخة، ومقاسة، ومبلّغ بها أولياء الأمور.",
    steps: [
      {
        num: "01",
        title: "تشخيص كتابي وشفوي",
        desc: "45 دقيقة لتحديد المستوى الحقيقي، رصد الثغرات، وتثبيت نقطة انطلاق موضوعية.",
      },
      {
        num: "02",
        title: "خطة مؤرخة فصل بفصل",
        desc: "جدول زمني واضح، فصلاً بفصل، حتى الاختبار التجريبي ثم الامتحان الرسمي.",
      },
      {
        num: "03",
        title: "اختبارات تجريبية موقوتة",
        desc: "كل شهر اختبار في ظروف حقيقية، يُصحح سطراً بسطر مع التلميذ.",
      },
      {
        num: "04",
        title: "تقرير شهري للأولياء",
        desc: "ملخص قصير عبر واتساب: الحضور، التقدم، وما ينبغي العمل عليه الشهر المقبل.",
      },
    ],
    portal: {
      title: "مساحة الأولياء، دون تثبيت أي تطبيق.",
      desc: "كل شهر تصلك رسالة واضحة. لا لوحة تحكم معقدة — فقط الأساسي، على واتساب.",
      bullets: [
        "الحضور الأسبوعي",
        "متوسط الدرجات في الاختبارات التجريبية",
        "الفصل التالي في الخطة",
        "رد خلال 24 ساعة مضمون",
      ],
    },
    testimonials: [
      {
        quote: "انتقلت ابنتي من 11 إلى 15.5 في الرياضيات خلال فصل واحد. التقرير الشهري على واتساب طمأننا فعلاً.",
        name: "سلمى ب.",
        role: "أم تلميذة في البكالوريا 2 SM",
        city: "المعاريف، الدار البيضاء",
      },
      {
        quote: "حضّرت شهادة غوته B2 في خمسة أشهر، مساءً بعد العمل. نجحت من المحاولة الأولى.",
        name: "يوسف ك.",
        role: "تلميذ · شهادة غوته B2",
        city: "عين الشق، الدار البيضاء",
      },
      {
        quote: "12 في القسم يغير كل شيء. ابني أصبح يطرح الأسئلة دون خجل، والاختبارات التجريبية أقل توتراً.",
        name: "نادية ع.",
        role: "أم تلميذ في البكالوريا 1",
        city: "بورنازل، الدار البيضاء",
      },
    ],
  },
  faq: {
    eyebrow: "الأسئلة الشائعة",
    title: "إجابات قبل أن تسأل.",
    subtitle: "الرسوم، الدروس التداركية، عدد التلاميذ، الشهادات: أكثر ما يسألنا عنه الأولياء.",
    items: [
      {
        q: "ما الرسوم الشهرية، وهناك التزام سنوي؟",
        a: "لا، لا يوجد أي التزام سنوي. كل وحدة تُدفع شهرياً — من 380 إلى 560 درهماً حسب المادة. تحسب الخصم تلقائياً: −10% من وحدتين و−15% من ثلاث وحدات.",
      },
      {
        q: "كم تلميذاً في القسم؟",
        a: "12 كحد أقصى، في جميع المسارات والمستويات. هذا حد صارم وليس متوسطاً. كل تلميذ يجري تشخيصاً فردياً ويعمل حسب خطته الخاصة.",
      },
      {
        q: "ابني متأخر. هل يمكنه التدارك؟",
        a: "نعم. يحدد التشخيص الأولي الفصول الناقصة بدقة، ثم نبني خطة تدارك مؤرخة مع حصة دعم موجهة أسبوعياً حتى يلحق بمستواه.",
      },
      {
        q: "هل تحضّرون للشهادات الدولية؟",
        a: "نعم: شهادة غوته B1/B2 و telc للألمانية، و IELTS Academic و TCF كندا. كل مسار يتضمن اختبارات تجريبية موقوتة وتصحيحاً مفصلاً في التقرير الشهري.",
      },
      {
        q: "ما الأوقات المتاحة؟",
        a: "مساء أيام الأسبوع من 17:30 إلى 21:00 (الاثنين–الخميس)، والسبت مكثفاً من 09:00 إلى 17:00. المركز مفتوح 6 أيام أسبوعياً من 09 إلى 21.",
      },
      {
        q: "كيف تتابعون تقدم ابني؟",
        a: "كل شهر تصلك عبر واتساب رسالة قصيرة: الحضور، متوسط الاختبارات التجريبية، الفصل التالي، ونقطة تحتاج الانتباه. يمكنك مراسلتنا في أي وقت — الرد خلال 24 ساعة مضمون.",
      },
    ],
    contactCta: "سؤال آخر؟ راسلنا على واتساب",
  },
  finalCta: {
    eyebrow: "12 مقعداً فقط في كل مجموعة",
    title: "ابدأ بـ 45 دقيقة. الباقي سيتبع.",
    desc: "تشخيص صادق، خطة مؤرخة، وسعر واضح. بدون التزام ومفاجآت.",
    cta: "احجز تشخيصك المجاني",
    secondary: "اكتشف البرامج",
    note: "الرد خلال 24 ساعة · بولفار زركتوني، المعاريف، الدار البيضاء",
  },
  footer: {
    tagline: "دقة أكاديمية، صنعة مغربية. بالمعاريف منذ 2016.",
    addressLabel: "العنوان",
    contactLabel: "اتصل بنا",
    hoursLabel: "الساعات",
    exploreLabel: "استكشف",
    legal: "© GPTARB أكاديمية. جميع الحقوق محفوظة.",
    seo: "تحضير البكالوريا المغربية · الألمانية A1–B2 · IELTS · TCF كندا · الدار البيضاء",
    backToTop: "العودة للأعلى",
  },
  whatsapp: {
    booking:
      "مرحباً GPTARB، أود حجز تشخيصي المجاني لمدة 45 دقيقة.\nالمسار: {track}\nالاسم: {name}\nالهاتف: {phone}",
    orientation:
      "مرحباً GPTARB، نصّحني أداة التوجيه بوحدة {code}.\nالهدف: {objective}\nالوقت: {schedule}\nالرسوم الشهرية المعلنة: {price} درهم.\nالاسم: {name}\nالهاتف: {phone}\nيرجى تأكيد الجلسة القادمة.",
    program:
      "مرحباً GPTARB، أود التسجيل في برنامج {code} ({title}).\nالوقت المفضل: {schedule}\nالاسم: {name}\nالهاتف: {phone}\nيرجى الاتصال بي خلال 24 ساعة.",
    configurator:
      "مرحباً GPTARB، هذه خطتي المركّبة:\n{modules}\nالمجموع الشهري المقدّر: {total} درهم · {hours} ساعة/أسبوع\nالوقت: {schedule}\nالاسم: {name}\nالهاتف: {phone}",
    vault:
      "مرحباً GPTARB، أود الحصول على المورد « {resource} ».\nالاسم: {name}\nالهاتف: {phone}\nيرجى إرساله على واتساب.",
    general: "مرحباً GPTARB، لدي سؤال. هل يمكنكم الاتصال بي؟\nالاسم: {name}\nالهاتف: {phone}",
  },
};

export const dictionaries = { fr, en, de, ar };
export type Locale = keyof typeof dictionaries;
export const locales: Locale[] = ["fr", "en", "de", "ar"];
export const defaultLocale: Locale = "fr";

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
