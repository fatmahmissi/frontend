const app = document.getElementById('app');
const loader = document.getElementById('page-loader');
const toastContainer = document.getElementById('toast-container');

const state = {
  theme: localStorage.getItem('rh-theme') || 'light',
  language: localStorage.getItem('rh-language') || 'fr',
  isLoggedIn: false,
  currentUser: null,
  currentPage: 'landing',
  selectedJobId: 'job-1',
  authMode: 'login',
  favorites: ['job-2'],
  applications: [
    {
      id: 1,
      role: 'Product Designer',
      status: 'En revue',
      date: '08/07/2026',
    },
  ],
  chatMessages: [
    {
      role: 'ai',
      text: 'Bonjour ! Je peux vous aider à préparer vos prochaines étapes RH, trouver un poste adapté ou organiser un entretien.',
    },
  ],
};

const users = {
  admin: {
    email: 'admin@rh.com',
    password: 'admin123',
    role: 'admin',
    name: 'Amina Rahal',
  },
  manager: {
    email: 'manager@rh.com',
    password: 'manager123',
    role: 'manager',
    name: 'Youssef Benali',
  },
  candidate: {
    email: 'candidat@rh.com',
    password: 'candidat123',
    role: 'candidate',
    name: 'Leila Kaddour',
  },
};

const jobsByLanguage = {
  fr: [
    {
      id: 'job-1',
      title: 'Product Designer Senior',
      company: 'Northstar Labs',
      location: 'Paris, France',
      type: 'Temps plein',
      salary: '70k–85k €',
      description: 'Concevoir des expériences de recrutement premium pour une plateforme RH SaaS.',
      tags: ['Design', 'SaaS', 'Remote'],
    },
    {
      id: 'job-2',
      title: 'Talent Acquisition Lead',
      company: 'Mediacore',
      location: 'Lyon, France',
      type: 'CDI',
      salary: '65k–78k €',
      description: 'Piloter l’acquisition de talents pour un portefeuille de clients internationaux.',
      tags: ['Recrutement', 'Leadership', 'Hybrid'],
    },
    {
      id: 'job-3',
      title: 'HR Operations Analyst',
      company: 'Lumina AI',
      location: 'Marseille, France',
      type: 'Temps partiel',
      salary: '42k–55k €',
      description: 'Optimiser les processus RH et la gouvernance des données de talents.',
      tags: ['Ops', 'Data', 'Analytique'],
    },
  ],
  en: [
    {
      id: 'job-1',
      title: 'Senior Product Designer',
      company: 'Northstar Labs',
      location: 'Paris, France',
      type: 'Full-time',
      salary: '70k–85k €',
      description: 'Design premium recruiting experiences for an HR SaaS platform.',
      tags: ['Design', 'SaaS', 'Remote'],
    },
    {
      id: 'job-2',
      title: 'Talent Acquisition Lead',
      company: 'Mediacore',
      location: 'Lyon, France',
      type: 'Permanent',
      salary: '65k–78k €',
      description: 'Lead talent acquisition for an international client portfolio.',
      tags: ['Recruiting', 'Leadership', 'Hybrid'],
    },
    {
      id: 'job-3',
      title: 'HR Operations Analyst',
      company: 'Lumina AI',
      location: 'Marseille, France',
      type: 'Part-time',
      salary: '42k–55k €',
      description: 'Optimize HR processes and talent data governance.',
      tags: ['Ops', 'Data', 'Analytics'],
    },
  ],
  ar: [
    {
      id: 'job-1',
      title: 'مصمم منتجات أول',
      company: 'Northstar Labs',
      location: 'باريس، فرنسا',
      type: 'دوام كامل',
      salary: '70k–85k €',
      description: 'تصميم تجارب توظيف مميزة لمنصة موارد بشرية كخدمة.',
      tags: ['تصميم', 'SaaS', 'عن بُعد'],
    },
    {
      id: 'job-2',
      title: 'قائد تجنيد المواهب',
      company: 'Mediacore',
      location: 'ليون، فرنسا',
      type: 'دوام دائم',
      salary: '65k–78k €',
      description: 'قيادة تجنيد المواهب لحافظة عملاء دولية.',
      tags: ['توظيف', 'قيادة', 'هجين'],
    },
    {
      id: 'job-3',
      title: 'محلل عمليات الموارد البشرية',
      company: 'Lumina AI',
      location: 'مرسيليا، فرنسا',
      type: 'دوام جزئي',
      salary: '42k–55k €',
      description: 'تحسين عمليات الموارد البشرية وحوكمة بيانات المواهب.',
      tags: ['عمليات', 'بيانات', 'تحليل'],
    },
  ],
  de: [
    {
      id: 'job-1',
      title: 'Senior Product Designer',
      company: 'Northstar Labs',
      location: 'Paris, Frankreich',
      type: 'Vollzeit',
      salary: '70k–85k €',
      description: 'Gestaltung premium Recruiting-Erlebnisse für eine HR-SaaS-Plattform.',
      tags: ['Design', 'SaaS', 'Remote'],
    },
    {
      id: 'job-2',
      title: 'Talent Acquisition Lead',
      company: 'Mediacore',
      location: 'Lyon, Frankreich',
      type: 'Festanstellung',
      salary: '65k–78k €',
      description: 'Leiten Sie die Talentakquise für ein internationales Kundenportfolio.',
      tags: ['Recruiting', 'Leadership', 'Hybrid'],
    },
    {
      id: 'job-3',
      title: 'HR Operations Analyst',
      company: 'Lumina AI',
      location: 'Marseille, Frankreich',
      type: 'Teilzeit',
      salary: '42k–55k €',
      description: 'Optimieren Sie HR-Prozesse und Talentdaten-Governance.',
      tags: ['Ops', 'Daten', 'Analyse'],
    },
  ],
};

function getJobs() {
  return jobsByLanguage[state.language] || jobsByLanguage.fr;
}

const testimonials = [
  {
    name: 'Sofia Laurent',
    role: 'Head of Talent',
    quote: 'RhFlow a transformé notre expérience de sélection avec une vraie fluidité.',
  },
  {
    name: 'Karim Bouzid',
    role: 'People Manager',
    quote: 'Le tableau de bord et le chatbot ont réduit notre temps de réponse de 40 %.',
  },
];

const faqCatalog = {
  fr: [
    {
      question: 'Le produit est-il vraiment sans backend ?',
      answer: 'Oui, cette version est un frontend purement simulé avec données mock et interactions locales.',
    },
    {
      question: 'Puis-je changer de thème ?',
      answer: 'Oui, le mode clair/sombre est mémorisé dans le navigateur via localStorage.',
    },
    {
      question: 'Les comptes sont-ils réels ?',
      answer: 'Non, ils sont statiques et servent uniquement à simuler une connexion.',
    },
  ],
  en: [
    {
      question: 'Is the product really backend-free?',
      answer: 'Yes, this version is a purely simulated frontend with mock data and local interactions.',
    },
    {
      question: 'Can I change the theme?',
      answer: 'Yes, the light/dark mode is saved in the browser through localStorage.',
    },
    {
      question: 'Are the accounts real?',
      answer: 'No, they are static and only used to simulate a login.',
    },
  ],
  ar: [
    {
      question: 'هل المنتج فعلاً بدون backend؟',
      answer: 'نعم، هذه النسخة واجهة أمامية محاكاة بالكامل مع بيانات mock وتفاعلات محلية.',
    },
    {
      question: 'هل يمكنني تغيير السمة؟',
      answer: 'نعم، يتم حفظ الوضع الفاتح/الداكن في المتصفح عبر localStorage.',
    },
    {
      question: 'هل الحسابات حقيقية؟',
      answer: 'لا، إنها ثابتة وتُستخدم فقط لمحاكاة تسجيل الدخول.',
    },
  ],
  de: [
    {
      question: 'Ist das Produkt wirklich ohne Backend?',
      answer: 'Ja, diese Version ist ein rein simuliertes Frontend mit Mock-Daten und lokalen Interaktionen.',
    },
    {
      question: 'Kann ich das Thema ändern?',
      answer: 'Ja, der Hell-/Dunkelmodus wird im Browser über localStorage gespeichert.',
    },
    {
      question: 'Sind die Konten echt?',
      answer: 'Nein, sie sind statisch und dienen nur zur Simulation eines Logins.',
    },
  ],
};

function getFaqItems() {
  return faqCatalog[state.language] || faqCatalog.fr;
}

const translations = {
  fr: {
    nav: { features: 'Fonctionnalités', services: 'Services', contact: 'Contact', login: 'Connexion' },
    theme: { dark: 'Sombre', light: 'Clair' },
    home: {
      title: 'Plateforme RH intelligente, moderne et sans backend.',
      subtitle: 'Centralisez le recrutement, les candidatures et le suivi des talents avec une expérience SaaS premium entièrement simulée.',
      login: 'Se connecter',
      register: 'Créer un compte',
      imageAlt: 'Équipe RH collaborative',
      badges: { ai: 'Chatbot IA', mock: 'Données mock', responsive: 'Responsive' },
      stats: { jobs: 'Offres actives', candidates: 'Candidats suivis', satisfaction: 'Satisfaction équipe', productivity: 'Productivité' },
      journey: {
        title: 'Parcours utilisateur',
        subtitle: 'Chaque expérience est pensée comme une page dédiée à ses objectifs.',
        cards: { home: 'Accueil', homeText: 'Découvrez la vision produit et l’offre RH.', login: 'Connexion', loginText: 'Accédez à la simulation de compte selon votre profil.', dashboard: 'Dashboards', dashboardText: 'Explorez les tableaux de bord spécifiques pour chaque rôle.' }
      }
    },
    features: { title: 'Fonctionnalités premium', subtitle: 'Des workflows élégants pour les RH, les managers et les candidats.', items: { search: { title: 'Recherche intelligente', text: 'Des filtres rapides et des fiches candidates modernes pour mieux prioriser.' }, planning: { title: 'Planning collaboratif', text: 'Gérez les entretiens et les validations sans friction.' }, chatbot: { title: 'Chatbot IA', text: 'Un assistant conversationnel simulé pour répondre aux questions RH rapides.' } } },
    services: { title: 'Services', subtitle: 'Un socle de modules prêts à l’emploi.', items: { recruit: { title: 'Recrutement', text: 'Surveillez les étapes de sélection de bout en bout.' }, collab: { title: 'Collaboration', text: 'Partagez les avis, les notes et les commentaires en un clic.' }, ai: { title: 'Intelligence artificielle', text: 'Utilisez des suggestions de réponses et un parcours dédié au candidat.' } } },
    auth: { login: 'Connexion', register: 'Créer un compte', loginHint: 'Utilisez un compte de démonstration pour explorer la plateforme.', registerHint: 'L’inscription est simulée et ne nécessite aucune base de données.', password: 'Mot de passe', submitLogin: 'Se connecter', submitRegister: 'S’inscrire' },
    contact: { title: 'Contact', email: 'contact@rhflow.ai', phone: '+33 1 40 00 00 00' },
    pageLabels: { home: 'Accueil', features: 'Fonctionnalités', services: 'Services', login: 'Connexion', register: 'Créer un compte', dashboard: 'Dashboard', jobs: 'Offres d’emploi', jobDetail: 'Détail de l’offre', favorites: 'Favoris', applications: 'Candidatures', candidates: 'Gestion des candidats', interviews: 'Gestion des entretiens', reports: 'Rapports', calendar: 'Calendrier', reviews: 'Avis', chatbot: 'Chatbot IA', profile: 'Profil', settings: 'Paramètres', contact: 'Contact', faq: 'FAQ' },
    common: { logout: 'Déconnexion', home: 'Accueil', viewOffers: 'Voir les offres', open: 'Ouvrir', back: 'Retour', send: 'Envoyer' },
    sidebar: { admin: { role: 'Administrateur RH', dashboard: 'Dashboard', jobs: 'Offres', candidates: 'Candidats', interviews: 'Entretiens', reports: 'Rapports', calendar: 'Calendrier', profile: 'Profil', settings: 'Paramètres' }, manager: { role: 'Manager', dashboard: 'Dashboard', candidates: 'Candidats', reviews: 'Avis', calendar: 'Calendrier', chatbot: 'Chatbot' }, candidate: { role: 'Candidat', dashboard: 'Dashboard', jobs: 'Offres', applications: 'Candidatures', favorites: 'Favoris', chatbot: 'Chatbot', profile: 'Profil' } },
    dashboard: { admin: { metrics: { jobs: 'Offres ouvertes', applications: 'Candidatures ce mois', interviews: 'Entretiens planifiés', conversion: 'Taux de conversion' }, pipeline: 'Pipeline mensuel', growth: 'En croissance', notifications: 'Notifications', latest: 'Dernières candidatures', viewAll: 'Tout voir', table: { candidate: 'Candidat', role: 'Poste', status: 'Statut', date: 'Date' }, status: { review: 'En revue', validate: 'À valider', validated: 'Validée' } }, manager: { metrics: { shortlisted: 'Candidats présélectionnés', reviews: 'Avis reçus', interviews: 'Entretiens à confirmer', quality: 'Score de qualité' }, validate: 'À valider', calendar: 'Calendrier', today: '3 entretiens aujourd’hui, 1 feedback à publier.' }, candidate: { metrics: { favorites: 'Offres favorites', applications: 'Candidatures', progress: 'Suivi', score: 'Score de match' }, recommended: 'Offres recommandées', explore: 'Explorer', chatbot: 'Chatbot IA', open: 'Ouvrir', help: 'Posez vos questions sur les offres, les étapes de sélection ou la préparation d’un entretien.' } },
    jobs: { title: 'Offres d’emploi', count: 'poste(s) ouvert(s)', view: 'Voir l’offre', favorites: 'Favoris', empty: 'Aucune offre favorite pour le moment.', apply: 'Postuler', responsibilities: 'Responsabilités', required: 'Profil recherché', viewSingle: 'Voir' },
    applications: { title: 'Candidatures', empty: 'Aucune candidature encore envoyée.' },
    candidates: { adminTitle: 'Gestion des candidats', managerTitle: 'Candidats à évaluer', export: 'Exporter', name: 'Nom', score: 'Score', step: 'Étape' },
    interviews: { title: 'Gestion des entretiens' },
    reports: { title: 'Rapports RH', absence: 'Analyse des absences' },
    calendar: { title: 'Calendrier' },
    reviews: { title: 'Avis & commentaires' },
    chatbot: { title: 'Assistant IA', help: 'Posez une question ou demandez un résumé du pipeline RH.', suggestions: { jobs: 'Voir les offres', applications: 'Suivre mes candidatures', calendar: 'Planifier' }, placeholder: 'Écrivez votre question...', send: 'Envoyer' },
    profile: { title: 'Profil', name: 'Nom', email: 'Email', role: 'Rôle' },
    settings: { title: 'Paramètres', language: 'Langue', notifications: 'Notifications', save: 'Enregistrer' },
    footer: { text: '© 2026 RhFlow AI — Frontend de démonstration 100 % simulé.' },
    toasts: { logoutSuccess: 'Déconnexion réussie.', favoriteAdded: 'Offre ajoutée aux favoris.', favoriteRemoved: 'Offre retirée des favoris.', applicationSent: 'Candidature envoyée pour', invalidCredentials: 'Identifiants invalides. Veuillez utiliser les comptes de démonstration.', registerSuccess: 'Inscription simulée avec succès. Vous pouvez vous connecter avec un compte de démonstration.', welcome: 'Bienvenue, ' },
    chatbot: { title: 'Assistant IA', help: 'Posez une question ou demandez un résumé du pipeline RH.', suggestions: { jobs: 'Voir les offres', applications: 'Suivre mes candidatures', calendar: 'Planifier' }, placeholder: 'Écrivez votre question...', send: 'Envoyer', responses: { interview: 'Je peux vous préparer un scénario de 15 minutes avec questions techniques et comportementales.', jobs: 'Je vous recommande les postes “Talent Acquisition Lead” et “Product Designer Senior”.', candidate: 'Je peux vous aider à suivre l’avancement de la décision, la préparation des entretiens et les feedbacks.', fallback: 'Je vous propose un résumé de la journée RH, des actions prioritaires et une recommandation de prochain pas.' } },
    notFound: { title: 'Page introuvable', text: 'Cette vue de démonstration n’existe pas encore.', back: 'Retour au dashboard' }
  },
  en: {
    nav: { features: 'Features', services: 'Services', contact: 'Contact', login: 'Login' },
    theme: { dark: 'Dark', light: 'Light' },
    home: {
      title: 'Smart HR platform, modern and without a backend.',
      subtitle: 'Centralize recruiting, applications and talent tracking with a fully simulated premium SaaS experience.',
      login: 'Log in',
      register: 'Create account',
      imageAlt: 'Collaborative HR team',
      badges: { ai: 'AI Chatbot', mock: 'Mock data', responsive: 'Responsive' },
      stats: { jobs: 'Active jobs', candidates: 'Candidates tracked', satisfaction: 'Team satisfaction', productivity: 'Productivity' },
      journey: { title: 'User journey', subtitle: 'Each experience is designed as a dedicated page for its purpose.', cards: { home: 'Home', homeText: 'Discover the product vision and HR offering.', login: 'Login', loginText: 'Access the simulated account experience for your profile.', dashboard: 'Dashboards', dashboardText: 'Explore role-specific dashboards.' } }
    },
    features: { title: 'Premium features', subtitle: 'Elegant workflows for HR, managers and candidates.', items: { search: { title: 'Smart search', text: 'Fast filters and modern candidate profiles to prioritize better.' }, planning: { title: 'Collaborative planning', text: 'Manage interviews and approvals without friction.' }, chatbot: { title: 'AI Chatbot', text: 'A simulated conversational assistant for quick HR questions.' } } },
    services: { title: 'Services', subtitle: 'A ready-to-use module foundation.', items: { recruit: { title: 'Recruiting', text: 'Track each stage of the selection process end to end.' }, collab: { title: 'Collaboration', text: 'Share feedback, notes and comments in one click.' }, ai: { title: 'Artificial intelligence', text: 'Use answer suggestions and a dedicated candidate journey.' } } },
    auth: { login: 'Login', register: 'Create account', loginHint: 'Use a demo account to explore the platform.', registerHint: 'Registration is simulated and requires no database.', password: 'Password', submitLogin: 'Sign in', submitRegister: 'Register' },
    contact: { title: 'Contact', email: 'contact@rhflow.ai', phone: '+33 1 40 00 00 00' },
    pageLabels: { home: 'Home', features: 'Features', services: 'Services', login: 'Login', register: 'Create account', dashboard: 'Dashboard', jobs: 'Job offers', jobDetail: 'Job details', favorites: 'Favorites', applications: 'Applications', candidates: 'Candidate management', interviews: 'Interview management', reports: 'Reports', calendar: 'Calendar', reviews: 'Reviews', chatbot: 'AI Chatbot', profile: 'Profile', settings: 'Settings', contact: 'Contact', faq: 'FAQ' },
    common: { logout: 'Logout', home: 'Home', viewOffers: 'View jobs', open: 'Open', back: 'Back', send: 'Send' },
    sidebar: { admin: { role: 'HR Administrator', dashboard: 'Dashboard', jobs: 'Jobs', candidates: 'Candidates', interviews: 'Interviews', reports: 'Reports', calendar: 'Calendar', profile: 'Profile', settings: 'Settings' }, manager: { role: 'Manager', dashboard: 'Dashboard', candidates: 'Candidates', reviews: 'Reviews', calendar: 'Calendar', chatbot: 'Chatbot' }, candidate: { role: 'Candidate', dashboard: 'Dashboard', jobs: 'Jobs', applications: 'Applications', favorites: 'Favorites', chatbot: 'Chatbot', profile: 'Profile' } },
    dashboard: { admin: { metrics: { jobs: 'Open jobs', applications: 'Applications this month', interviews: 'Scheduled interviews', conversion: 'Conversion rate' }, pipeline: 'Monthly pipeline', growth: 'Growing', notifications: 'Notifications', latest: 'Latest applications', viewAll: 'View all', table: { candidate: 'Candidate', role: 'Role', status: 'Status', date: 'Date' }, status: { review: 'Under review', validate: 'To validate', validated: 'Validated' } }, manager: { metrics: { shortlisted: 'Shortlisted candidates', reviews: 'Reviews received', interviews: 'Interviews to confirm', quality: 'Quality score' }, validate: 'To validate', calendar: 'Calendar', today: '3 interviews today, 1 feedback to publish.' }, candidate: { metrics: { favorites: 'Favorite jobs', applications: 'Applications', progress: 'Progress', score: 'Match score' }, recommended: 'Recommended jobs', explore: 'Explore', chatbot: 'AI Chatbot', open: 'Open', help: 'Ask questions about jobs, selection steps or interview prep.' } },
    jobs: { title: 'Job offers', count: 'open position(s)', view: 'View offer', favorites: 'Favorites', empty: 'No favorite jobs yet.', apply: 'Apply', responsibilities: 'Responsibilities', required: 'Required profile', viewSingle: 'View' },
    applications: { title: 'Applications', empty: 'No applications sent yet.' },
    candidates: { adminTitle: 'Candidate management', managerTitle: 'Candidates to evaluate', export: 'Export', name: 'Name', score: 'Score', step: 'Stage' },
    interviews: { title: 'Interview management' },
    reports: { title: 'HR reports', absence: 'Absence analysis' },
    calendar: { title: 'Calendar' },
    reviews: { title: 'Reviews & comments' },
    chatbot: { title: 'AI Assistant', help: 'Ask a question or request a summary of the HR pipeline.', suggestions: { jobs: 'View jobs', applications: 'Track my applications', calendar: 'Plan' }, placeholder: 'Write your question...', send: 'Send' },
    profile: { title: 'Profile', name: 'Name', email: 'Email', role: 'Role' },
    settings: { title: 'Settings', language: 'Language', notifications: 'Notifications', save: 'Save' },
    footer: { text: '© 2026 RhFlow AI — 100% simulated demo frontend.' },
    toasts: { logoutSuccess: 'Logged out successfully.', favoriteAdded: 'Job added to favorites.', favoriteRemoved: 'Job removed from favorites.', applicationSent: 'Application sent for', invalidCredentials: 'Invalid credentials. Please use the demo accounts.', registerSuccess: 'Simulated registration completed successfully. You can sign in with a demo account.', welcome: 'Welcome, ' },
    chatbot: { title: 'AI Assistant', help: 'Ask a question or request a summary of the HR pipeline.', suggestions: { jobs: 'View jobs', applications: 'Track my applications', calendar: 'Plan' }, placeholder: 'Write your question...', send: 'Send', responses: { interview: 'I can prepare a 15-minute scenario with technical and behavioral questions.', jobs: 'I recommend the “Talent Acquisition Lead” and “Senior Product Designer” roles.', candidate: 'I can help you track decision progress, interview prep and feedback.', fallback: 'I can suggest a summary of the HR day, priority actions and a next step recommendation.' } },
    notFound: { title: 'Page not found', text: 'This demo view does not exist yet.', back: 'Back to dashboard' }
  },
  ar: {
    nav: { features: 'الميزات', services: 'الخدمات', contact: 'تواصل', login: 'تسجيل الدخول' },
    theme: { dark: 'داكن', light: 'فاتح' },
    home: {
      title: 'منصة موارد بشرية ذكية، حديثة وبدون backend.',
      subtitle: 'قم بتمركز التوظيف والطلبات وتتبع المواهب مع تجربة SaaS مميزة ومحاكاة بالكامل.',
      login: 'تسجيل الدخول',
      register: 'إنشاء حساب',
      imageAlt: 'فريق موارد بشرية متعاون',
      badges: { ai: 'بوت دردشة ذكي', mock: 'بيانات محاكاة', responsive: 'متجاوب' },
      stats: { jobs: 'وظائف نشطة', candidates: 'مرشحون متابعون', satisfaction: 'رضا الفريق', productivity: 'الإنتاجية' },
      journey: { title: 'رحلة المستخدم', subtitle: 'تم تصميم كل تجربة كصفحة مخصصة لهدفها.', cards: { home: 'الرئيسية', homeText: 'اكتشف رؤية المنتج وعرض الموارد البشرية.', login: 'تسجيل الدخول', loginText: 'استعرض تجربة الحساب المحاكاة وفقًا لملفك.', dashboard: 'لوحات القيادة', dashboardText: 'استكشف لوحات مخصصة لكل دور.' } }
    },
    features: { title: 'ميزات مميزة', subtitle: 'عمليات عمل أنيقة لقسم الموارد البشرية والمديرين والمرشحين.', items: { search: { title: 'بحث ذكي', text: 'مرشحات سريعة وملفات مرشحين حديثة لتحديد الأولويات بشكل أفضل.' }, planning: { title: 'تخطيط تعاوني', text: 'إدارة المقابلات والموافقات دون عناء.' }, chatbot: { title: 'بوت ذكي', text: 'مساعد محادثة محاكاة للإجابة على أسئلة الموارد البشرية السريعة.' } } },
    services: { title: 'الخدمات', subtitle: 'قالب وحدات جاهز للاستخدام.', items: { recruit: { title: 'التوظيف', text: 'تتبع كل مرحلة من عملية الانتقاء من البداية إلى النهاية.' }, collab: { title: 'التعاون', text: 'شارك الملاحظات والتعليقات بنقرة واحدة.' }, ai: { title: 'الذكاء الاصطناعي', text: 'استخدم اقتراحات الإجابات ومسارًا مخصصًا للمرشح.' } } },
    auth: { login: 'تسجيل الدخول', register: 'إنشاء حساب', loginHint: 'استخدم حسابًا تجريبيًا لاستكشاف المنصة.', registerHint: 'التسجيل محاكاة ولا يحتاج إلى قاعدة بيانات.', password: 'كلمة المرور', submitLogin: 'تسجيل الدخول', submitRegister: 'إنشاء حساب' },
    contact: { title: 'تواصل', email: 'contact@rhflow.ai', phone: '+33 1 40 00 00 00' },
    pageLabels: { home: 'الرئيسية', features: 'الميزات', services: 'الخدمات', login: 'تسجيل الدخول', register: 'إنشاء حساب', dashboard: 'لوحة التحكم', jobs: 'العروض الوظيفية', jobDetail: 'تفاصيل العرض', favorites: 'المفضلة', applications: 'الطلبات', candidates: 'إدارة المرشحين', interviews: 'إدارة المقابلات', reports: 'التقارير', calendar: 'التقويم', reviews: 'المراجعات', chatbot: 'بوت الذكاء الاصطناعي', profile: 'الملف الشخصي', settings: 'الإعدادات', contact: 'تواصل', faq: 'الأسئلة الشائعة' },
    common: { logout: 'تسجيل الخروج', home: 'الرئيسية', viewOffers: 'عرض الوظائف', open: 'فتح', back: 'رجوع', send: 'إرسال' },
    sidebar: { admin: { role: 'مدير الموارد البشرية', dashboard: 'لوحة التحكم', jobs: 'الوظائف', candidates: 'المرشحون', interviews: 'المقابلات', reports: 'التقارير', calendar: 'التقويم', profile: 'الملف', settings: 'الإعدادات' }, manager: { role: 'مدير', dashboard: 'لوحة التحكم', candidates: 'المرشحون', reviews: 'المراجعات', calendar: 'التقويم', chatbot: 'البوت' }, candidate: { role: 'مرشح', dashboard: 'لوحة التحكم', jobs: 'الوظائف', applications: 'الطلبات', favorites: 'المفضلة', chatbot: 'البوت', profile: 'الملف' } },
    dashboard: { admin: { metrics: { jobs: 'وظائف مفتوحة', applications: 'طلبات هذا الشهر', interviews: 'مقابلات مجدولة', conversion: 'معدل التحويل' }, pipeline: 'خط الأنابيب الشهري', growth: 'في نمو', notifications: 'الإشعارات', latest: 'آخر الطلبات', viewAll: 'عرض الكل', table: { candidate: 'المرشح', role: 'الوظيفة', status: 'الحالة', date: 'التاريخ' }, status: { review: 'قيد المراجعة', validate: 'في انتظار التحقق', validated: 'تم التحقق' } }, manager: { metrics: { shortlisted: 'مرشحون مختارون', reviews: 'مراجعات مستلمة', interviews: 'مقابلات تحتاج تأكيدًا', quality: 'درجة الجودة' }, validate: 'في انتظار التحقق', calendar: 'التقويم', today: '3 مقابلات اليوم، ومراجعة واحدة للنشر.' }, candidate: { metrics: { favorites: 'وظائف مفضلة', applications: 'الطلبات', progress: 'المتابعة', score: 'درجة المطابقة' }, recommended: 'وظائف موصى بها', explore: 'استكشاف', chatbot: 'بوت الذكاء الاصطناعي', open: 'فتح', help: 'اطرح أسئلة حول الوظائف أو خطوات الانتقاء أو تحضير المقابلات.' } },
    jobs: { title: 'العروض الوظيفية', count: 'وظيفة مفتوحة', view: 'عرض العرض', favorites: 'المفضلة', empty: 'لا توجد وظائف مفضلة بعد.', apply: 'تقديم', responsibilities: 'المسؤوليات', required: 'الملف المطلوب', viewSingle: 'عرض' },
    applications: { title: 'الطلبات', empty: 'لم يتم إرسال أي طلبات بعد.' },
    candidates: { adminTitle: 'إدارة المرشحين', managerTitle: 'مرشحون لتقييمهم', export: 'تصدير', name: 'الاسم', score: 'الدرجة', step: 'المرحلة' },
    interviews: { title: 'إدارة المقابلات' },
    reports: { title: 'تقارير الموارد البشرية', absence: 'تحليل الغياب' },
    calendar: { title: 'التقويم' },
    reviews: { title: 'المراجعات والتعليقات' },
    chatbot: { title: 'المساعد الذكي', help: 'اطرح سؤالًا أو اطلب ملخصًا لخط أنابيب الموارد البشرية.', suggestions: { jobs: 'عرض الوظائف', applications: 'متابعة طلبي', calendar: 'التخطيط' }, placeholder: 'اكتب سؤالك...', send: 'إرسال' },
    profile: { title: 'الملف الشخصي', name: 'الاسم', email: 'البريد الإلكتروني', role: 'الدور' },
    settings: { title: 'الإعدادات', language: 'اللغة', notifications: 'الإشعارات', save: 'حفظ' },
    footer: { text: '© 2026 RhFlow AI — واجهة أمامية تجريبية محاكاة بالكامل.' },
    toasts: { logoutSuccess: 'تم تسجيل الخروج بنجاح.', favoriteAdded: 'تمت إضافة العرض إلى المفضلة.', favoriteRemoved: 'تمت إزالة العرض من المفضلة.', applicationSent: 'تم إرسال الطلب لـ', invalidCredentials: 'بيانات الدخول غير صحيحة. يرجى استخدام حسابات العرض التوضيحي.', registerSuccess: 'تمت محاكاة التسجيل بنجاح. يمكنك تسجيل الدخول بحساب تجريبي.', welcome: 'مرحبًا، ' },
    chatbot: { title: 'المساعد الذكي', help: 'اطرح سؤالًا أو اطلب ملخصًا لخط أنابيب الموارد البشرية.', suggestions: { jobs: 'عرض الوظائف', applications: 'متابعة طلبي', calendar: 'التخطيط' }, placeholder: 'اكتب سؤالك...', send: 'إرسال', responses: { interview: 'أستطيع إعداد سيناريو لمدة 15 دقيقة مع أسئلة تقنية وسلوكية.', jobs: 'أوصي بمهام “قائد تجنيد المواهب” و“مصمم منتجات أول”.', candidate: 'أستطيع مساعدتك في متابعة تقدم القرار، وإعداد المقابلات والملاحظات.', fallback: 'أستطيع اقتراح ملخص لليوم في الموارد البشرية والإجراءات ذات الأولوية والخطوة التالية.' } },
    notFound: { title: 'الصفحة غير موجودة', text: 'هذه الصفحة غير متاحة في العرض التوضيحي.', back: 'العودة إلى لوحة التحكم' }
  },
  de: {
    nav: { features: 'Funktionen', services: 'Dienstleistungen', contact: 'Kontakt', login: 'Anmelden' },
    theme: { dark: 'Dunkel', light: 'Hell' },
    home: {
      title: 'Intelligente HR-Plattform, modern und ohne Backend.',
      subtitle: 'Zentralisieren Sie Recruiting, Bewerbungen und Talentverfolgung mit einer vollständig simulierten Premium-SaaS-Erfahrung.',
      login: 'Anmelden',
      register: 'Konto erstellen',
      imageAlt: 'Kollaboratives HR-Team',
      badges: { ai: 'KI-Chatbot', mock: 'Mock-Daten', responsive: 'Responsiv' },
      stats: { jobs: 'Aktive Stellen', candidates: 'Verfolgte Kandidaten', satisfaction: 'Team-Zufriedenheit', productivity: 'Produktivität' },
      journey: { title: 'Benutzerweg', subtitle: 'Jede Erfahrung ist als eigene Seite für ihren Zweck konzipiert.', cards: { home: 'Startseite', homeText: 'Entdecken Sie die Produktvision und das HR-Angebot.', login: 'Anmeldung', loginText: 'Greifen Sie auf die simulierte Kontoszene für Ihr Profil zu.', dashboard: 'Dashboards', dashboardText: 'Erkunden Sie rollenbezogene Dashboards.' } }
    },
    features: { title: 'Premium-Funktionen', subtitle: 'Elegante Workflows für HR, Manager und Kandidaten.', items: { search: { title: 'Intelligente Suche', text: 'Schnelle Filter und moderne Kandidatenprofile für bessere Priorisierung.' }, planning: { title: 'Kollaborative Planung', text: 'Verwalten Sie Interviews und Freigaben ohne Reibung.' }, chatbot: { title: 'KI-Chatbot', text: 'Ein simulierter Gesprächsassistent für schnelle HR-Fragen.' } } },
    services: { title: 'Dienstleistungen', subtitle: 'Eine sofort einsetzbare Modullandschaft.', items: { recruit: { title: 'Recruiting', text: 'Verfolgen Sie jede Phase des Auswahlprozesses von Anfang bis Ende.' }, collab: { title: 'Zusammenarbeit', text: 'Teilen Sie Feedback, Notizen und Kommentare mit einem Klick.' }, ai: { title: 'Künstliche Intelligenz', text: 'Nutzen Sie Antwortvorschläge und einen dedizierten Kandidatenpfad.' } } },
    auth: { login: 'Anmelden', register: 'Konto erstellen', loginHint: 'Verwenden Sie ein Demo-Konto, um die Plattform zu erkunden.', registerHint: 'Die Registrierung ist simuliert und erfordert keine Datenbank.', password: 'Passwort', submitLogin: 'Anmelden', submitRegister: 'Registrieren' },
    contact: { title: 'Kontakt', email: 'contact@rhflow.ai', phone: '+33 1 40 00 00 00' },
    pageLabels: { home: 'Startseite', features: 'Funktionen', services: 'Dienstleistungen', login: 'Anmelden', register: 'Konto erstellen', dashboard: 'Dashboard', jobs: 'Stellenangebote', jobDetail: 'Stellendetails', favorites: 'Favoriten', applications: 'Bewerbungen', candidates: 'Kandidatenverwaltung', interviews: 'Interviewverwaltung', reports: 'Berichte', calendar: 'Kalender', reviews: 'Bewertungen', chatbot: 'KI-Chatbot', profile: 'Profil', settings: 'Einstellungen', contact: 'Kontakt', faq: 'FAQ' },
    common: { logout: 'Abmelden', home: 'Startseite', viewOffers: 'Stellen ansehen', open: 'Öffnen', back: 'Zurück', send: 'Senden' },
    sidebar: { admin: { role: 'HR-Administrator', dashboard: 'Dashboard', jobs: 'Stellen', candidates: 'Kandidaten', interviews: 'Interviews', reports: 'Berichte', calendar: 'Kalender', profile: 'Profil', settings: 'Einstellungen' }, manager: { role: 'Manager', dashboard: 'Dashboard', candidates: 'Kandidaten', reviews: 'Bewertungen', calendar: 'Kalender', chatbot: 'Chatbot' }, candidate: { role: 'Kandidat', dashboard: 'Dashboard', jobs: 'Stellen', applications: 'Bewerbungen', favorites: 'Favoriten', chatbot: 'Chatbot', profile: 'Profil' } },
    dashboard: { admin: { metrics: { jobs: 'Offene Stellen', applications: 'Bewerbungen diesen Monat', interviews: 'Geplante Interviews', conversion: 'Konversionsrate' }, pipeline: 'Monatlicher Pipeline-Stand', growth: 'Wachsend', notifications: 'Benachrichtigungen', latest: 'Neueste Bewerbungen', viewAll: 'Alle anzeigen', table: { candidate: 'Kandidat', role: 'Rolle', status: 'Status', date: 'Datum' }, status: { review: 'In Prüfung', validate: 'Zu prüfen', validated: 'Validiert' } }, manager: { metrics: { shortlisted: 'Vorausgewählte Kandidaten', reviews: 'Erhaltene Bewertungen', interviews: 'Zu bestätigende Interviews', quality: 'Qualitätswert' }, validate: 'Zu prüfen', calendar: 'Kalender', today: '3 Interviews heute, 1 Feedback zum Veröffentlichen.' }, candidate: { metrics: { favorites: 'Favorisierte Stellen', applications: 'Bewerbungen', progress: 'Verlauf', score: 'Übereinstimmungswert' }, recommended: 'Empfohlene Stellen', explore: 'Entdecken', chatbot: 'KI-Chatbot', open: 'Öffnen', help: 'Stellen Sie Fragen zu Stellen, Auswahlschritten oder Interviewvorbereitung.' } },
    jobs: { title: 'Stellenangebote', count: 'offene Stelle(n)', view: 'Angebot ansehen', favorites: 'Favoriten', empty: 'Noch keine Favoriten.', apply: 'Bewerben', responsibilities: 'Verantwortlichkeiten', required: 'Gesuchtes Profil', viewSingle: 'Ansehen' },
    applications: { title: 'Bewerbungen', empty: 'Noch keine Bewerbungen gesendet.' },
    candidates: { adminTitle: 'Kandidatenverwaltung', managerTitle: 'Zu bewertende Kandidaten', export: 'Exportieren', name: 'Name', score: 'Punktzahl', step: 'Phase' },
    interviews: { title: 'Interviewverwaltung' },
    reports: { title: 'HR-Berichte', absence: 'Abwesenheitsanalyse' },
    calendar: { title: 'Kalender' },
    reviews: { title: 'Bewertungen & Kommentare' },
    chatbot: { title: 'KI-Assistent', help: 'Stellen Sie eine Frage oder fordern Sie eine Zusammenfassung der HR-Pipeline an.', suggestions: { jobs: 'Stellen ansehen', applications: 'Meine Bewerbungen verfolgen', calendar: 'Planen' }, placeholder: 'Schreiben Sie Ihre Frage...', send: 'Senden' },
    profile: { title: 'Profil', name: 'Name', email: 'E-Mail', role: 'Rolle' },
    settings: { title: 'Einstellungen', language: 'Sprache', notifications: 'Benachrichtigungen', save: 'Speichern' },
    footer: { text: '© 2026 RhFlow AI — zu 100 % simulierte Demo-Frontend-Oberfläche.' },
    toasts: { logoutSuccess: 'Erfolgreich abgemeldet.', favoriteAdded: 'Stelle zu Favoriten hinzugefügt.', favoriteRemoved: 'Stelle aus Favoriten entfernt.', applicationSent: 'Bewerbung gesendet für', invalidCredentials: 'Ungültige Anmeldedaten. Bitte verwenden Sie die Demo-Konten.', registerSuccess: 'Die simulierte Registrierung war erfolgreich. Sie können sich mit einem Demo-Konto anmelden.', welcome: 'Willkommen, ' },
    chatbot: { title: 'KI-Assistent', help: 'Stellen Sie eine Frage oder fordern Sie eine Zusammenfassung der HR-Pipeline an.', suggestions: { jobs: 'Stellen ansehen', applications: 'Meine Bewerbungen verfolgen', calendar: 'Planen' }, placeholder: 'Schreiben Sie Ihre Frage...', send: 'Senden', responses: { interview: 'Ich kann ein 15-Minuten-Szenario mit technischen und verhaltensorientierten Fragen vorbereiten.', jobs: 'Ich empfehle die Rollen “Talent Acquisition Lead” und “Senior Product Designer”.', candidate: 'Ich kann Ihnen helfen, den Entscheidungsfortschritt, die Interviewvorbereitung und das Feedback zu verfolgen.', fallback: 'Ich kann Ihnen eine Zusammenfassung des HR-Tages, Prioritäten und einen nächsten Schritt empfehlen.' } },
    notFound: { title: 'Seite nicht gefunden', text: 'Diese Demo-Ansicht ist noch nicht vorhanden.', back: 'Zurück zum Dashboard' }
  }
};

function getText() {
  return translations[state.language] || translations.fr;
}

function init() {
  applyTheme();
  render();

  window.setTimeout(() => {
    loader?.classList.add('is-hidden');
    window.setTimeout(() => {
      loader?.remove();
    }, 400);
  }, 650);
}

function render() {
  if (!state.isLoggedIn) {
    app.innerHTML = renderPublicShell();
    return;
  }

  app.innerHTML = renderAuthenticatedApp();
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  document.documentElement.setAttribute('lang', state.language);
  document.documentElement.dir = state.language === 'ar' ? 'rtl' : 'ltr';
}

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('rh-theme', state.theme);
  applyTheme();
  render();
}

function changeLanguage(lang) {
  state.language = lang;
  localStorage.setItem('rh-language', lang);
  applyTheme();
  render();
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 2200);
}

function handleChange(event) {
  const target = event.target;
  if (target.dataset.action === 'change-language') {
    changeLanguage(target.value);
  }
}

function handleClick(event) {
  const t = getText();
  const target = event.target.closest('[data-action], [data-page], [data-id]');
  if (!target) return;

  if (target.dataset.action === 'toggle-theme') {
    toggleTheme();
    return;
  }

  if (target.dataset.action === 'change-language') {
    changeLanguage(target.dataset.lang);
    return;
  }

  if (target.dataset.action === 'login-mode') {
    state.authMode = 'login';
    state.currentPage = 'login';
    render();
    return;
  }

  if (target.dataset.action === 'register-mode') {
    state.authMode = 'register';
    state.currentPage = 'register';
    render();
    return;
  }

  if (target.dataset.action === 'logout') {
    state.isLoggedIn = false;
    state.currentUser = null;
    state.currentPage = 'landing';
    render();
    showToast(t.toasts.logoutSuccess);
    return;
  }

  if (target.dataset.action === 'favorite') {
    const jobId = target.dataset.id;
    if (state.favorites.includes(jobId)) {
      state.favorites = state.favorites.filter((id) => id !== jobId);
      showToast(t.toasts.favoriteRemoved);
    } else {
      state.favorites.push(jobId);
      showToast(t.toasts.favoriteAdded);
    }
    render();
    return;
  }

  if (target.dataset.action === 'apply') {
    const job = jobs.find((item) => item.id === target.dataset.id);
    state.applications.unshift({
      id: Date.now(),
      role: job.title,
      status: 'Candidature envoyée',
      date: new Date().toLocaleDateString('fr-FR'),
    });
    showToast(`${t.toasts.applicationSent} ${job.title}.`);
    state.currentPage = 'applications';
    render();
    return;
  }

  if (target.dataset.action === 'view-job') {
    state.selectedJobId = target.dataset.id;
    state.currentPage = 'job-detail';
    render();
    return;
  }

  if (target.dataset.action === 'go-jobs') {
    state.currentPage = 'jobs';
    render();
    return;
  }

  if (target.dataset.page) {
    state.currentPage = target.dataset.page;
    render();
  }
}

function handleSubmit(event) {
  const t = getText();
  if (event.target.id === 'login-form') {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');

    const foundUser = Object.values(users).find((user) => user.email === email && user.password === password);
    if (foundUser) {
      state.currentUser = foundUser;
      state.isLoggedIn = true;
      state.currentPage = 'dashboard';
      render();
      showToast(`${t.toasts.welcome}${foundUser.name}.`);
    } else {
      showToast(t.toasts.invalidCredentials);
    }
    return;
  }

  if (event.target.id === 'register-form') {
    event.preventDefault();
    showToast(t.toasts.registerSuccess);
    state.authMode = 'login';
    render();
  }

  if (event.target.id === 'chat-form') {
    event.preventDefault();
    const formData = new FormData(event.target);
    const message = formData.get('message').trim();
    if (!message) return;

    state.chatMessages.push({ role: 'user', text: message });
    const response = generateChatReply(message);
    state.chatMessages.push({ role: 'ai', text: response });
    render();
  }
}

function generateChatReply(message) {
  const t = getText();
  const text = message.toLowerCase();
  if (text.includes('entretien')) return t.chatbot.responses.interview;
  if (text.includes('offre')) return t.chatbot.responses.jobs;
  if (text.includes('candidat')) return t.chatbot.responses.candidate;
  return t.chatbot.responses.fallback;
}

function renderPublicShell() {
  const t = getText();
  return `
    <div class="landing-shell">
      <header class="topbar">
        <button class="brand" data-page="landing" type="button">
          <span class="brand-badge"><i class="fa-solid fa-users"></i></span>
          <span>RhFlow AI</span>
        </button>
        <nav class="nav-links">
          <button class="btn-outline" data-page="features">${t.nav.features}</button>
          <button class="btn-outline" data-page="services">${t.nav.services}</button>
          <button class="btn-outline" data-page="faq">${t.pageLabels.faq}</button>
          <button class="btn-outline" data-page="contact">${t.nav.contact}</button>
          <select class="btn-outline" data-action="change-language" data-lang="${state.language}" style="appearance: auto;">
            <option value="fr" ${state.language === 'fr' ? 'selected' : ''}>🇫🇷 FR</option>
            <option value="en" ${state.language === 'en' ? 'selected' : ''}>🇬🇧 EN</option>
            <option value="ar" ${state.language === 'ar' ? 'selected' : ''}>🇸🇦 AR</option>
            <option value="de" ${state.language === 'de' ? 'selected' : ''}>🇩🇪 DE</option>
          </select>
          <button class="btn-outline" data-action="toggle-theme"><i class="fa-solid fa-${state.theme === 'light' ? 'moon' : 'sun'}"></i> ${state.theme === 'light' ? t.theme.dark : t.theme.light}</button>
          <button class="btn" data-page="login">${t.nav.login}</button>
        </nav>
      </header>

      <main class="section">
        ${renderPublicPageContent(state.currentPage)}
      </main>

      <footer class="footer">
        ${t.footer.text}
      </footer>
    </div>
  `;
}

function renderPublicPageContent(page) {
  switch (page) {
    case 'features':
      return renderFeaturesPage();
    case 'services':
      return renderServicesPage();
    case 'faq':
      return renderFaqPage();
    case 'contact':
      return renderContactPage();
    case 'login':
      return renderAuthPage('login');
    case 'register':
      return renderAuthPage('register');
    default:
      return renderLandingPage();
  }
}

function renderLandingPage() {
  const t = getText();
  return `
    <section class="hero">
      <div class="hero-copy">
        <h1>${t.home.title}</h1>
        <p>${t.home.subtitle}</p>
        <div class="hero-actions">
          <button class="btn" data-page="login">${t.home.login}</button>
          <button class="btn-outline" data-page="register">${t.home.register}</button>
        </div>
        <div class="hero-badges">
          <span><i class="fa-solid fa-bolt"></i> ${t.home.badges.ai}</span>
          <span><i class="fa-solid fa-shield-halved"></i> ${t.home.badges.mock}</span>
          <span><i class="fa-solid fa-mobile-screen"></i> ${t.home.badges.responsive}</span>
        </div>
      </div>
      <div class="hero-media">
        <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1100&q=80" alt="${t.home.imageAlt}" />
      </div>
    </section>

    <section class="section">
      <div class="stats-row">
        <div class="stat-card">
          <i class="fa-solid fa-briefcase"></i>
          <strong>+120</strong>
          <span>${t.home.stats.jobs}</span>
        </div>
        <div class="stat-card">
          <i class="fa-solid fa-users"></i>
          <strong>4.8k</strong>
          <span>${t.home.stats.candidates}</span>
        </div>
        <div class="stat-card">
          <i class="fa-solid fa-comments"></i>
          <strong>96%</strong>
          <span>${t.home.stats.satisfaction}</span>
        </div>
        <div class="stat-card">
          <i class="fa-solid fa-chart-line"></i>
          <strong>3x</strong>
          <span>${t.home.stats.productivity}</span>
        </div>
      </div>
    </section>

    <section class="section section-card">
      <div class="section-head">
        <h2>${t.home.journey.title}</h2>
        <p>${t.home.journey.subtitle}</p>
      </div>
      <div class="grid-3">
        <div class="feature-card">
          <i class="fa-solid fa-star"></i>
          <h3>${t.home.journey.cards.home}</h3>
          <p>${t.home.journey.cards.homeText}</p>
        </div>
        <div class="feature-card">
          <i class="fa-solid fa-lock"></i>
          <h3>${t.home.journey.cards.login}</h3>
          <p>${t.home.journey.cards.loginText}</p>
        </div>
        <div class="feature-card">
          <i class="fa-solid fa-layer-group"></i>
          <h3>${t.home.journey.cards.dashboard}</h3>
          <p>${t.home.journey.cards.dashboardText}</p>
        </div>
      </div>
    </section>
  `;
}

function renderFeaturesPage() {
  const t = getText();
  return `
    <section class="section section-card">
      <div class="section-head">
        <h2>${t.features.title}</h2>
        <p>${t.features.subtitle}</p>
      </div>
      <div class="grid-3">
        <div class="feature-card">
          <i class="fa-solid fa-magnifying-glass"></i>
          <h3>${t.features.items.search.title}</h3>
          <p>${t.features.items.search.text}</p>
        </div>
        <div class="feature-card">
          <i class="fa-solid fa-calendar-check"></i>
          <h3>${t.features.items.planning.title}</h3>
          <p>${t.features.items.planning.text}</p>
        </div>
        <div class="feature-card">
          <i class="fa-solid fa-robot"></i>
          <h3>${t.features.items.chatbot.title}</h3>
          <p>${t.features.items.chatbot.text}</p>
        </div>
      </div>
    </section>
  `;
}

function renderServicesPage() {
  const t = getText();
  return `
    <section class="section section-card">
      <div class="section-head">
        <h2>${t.services.title}</h2>
        <p>${t.services.subtitle}</p>
      </div>
      <div class="grid-3">
        <div class="service-card">
          <i class="fa-solid fa-user-tie"></i>
          <h3>${t.services.items.recruit.title}</h3>
          <p>${t.services.items.recruit.text}</p>
        </div>
        <div class="service-card">
          <i class="fa-solid fa-people-group"></i>
          <h3>${t.services.items.collab.title}</h3>
          <p>${t.services.items.collab.text}</p>
        </div>
        <div class="service-card">
          <i class="fa-solid fa-brain"></i>
          <h3>${t.services.items.ai.title}</h3>
          <p>${t.services.items.ai.text}</p>
        </div>
      </div>
    </section>
  `;
}

function renderAuthPage(mode) {
  const isLogin = mode === 'login';
  const t = getText();
  return `
    <div class="auth-shell">
      <div class="auth-card">
        <div class="auth-switch">
          <button class="${isLogin ? 'active' : ''}" data-page="login" type="button">${t.auth.login}</button>
          <button class="${isLogin ? '' : 'active'}" data-page="register" type="button">${t.auth.register}</button>
        </div>
        <h2>${isLogin ? t.auth.login : t.auth.register}</h2>
        <p>${isLogin ? t.auth.loginHint : t.auth.registerHint}</p>
        <form id="${isLogin ? 'login-form' : 'register-form'}">
          <div class="form-group">
            <label>Email</label>
            <input name="email" type="email" placeholder="admin@rh.com" required />
          </div>
          <div class="form-group">
            <label>${t.auth.password}</label>
            <input name="password" type="password" placeholder="admin123" required />
          </div>
          <button class="btn" type="submit">${isLogin ? t.auth.submitLogin : t.auth.submitRegister}</button>
        </form>
      </div>
    </div>
  `;
}

function renderAuthenticatedApp() {
  const t = getText();
  const user = state.currentUser;
  const role = user.role;
  const navItems = role === 'admin'
    ? [
        { label: t.sidebar.admin.dashboard, page: 'dashboard', icon: 'fa-house' },
        { label: t.sidebar.admin.jobs, page: 'jobs', icon: 'fa-briefcase' },
        { label: t.sidebar.admin.candidates, page: 'candidates', icon: 'fa-users' },
        { label: t.sidebar.admin.interviews, page: 'interviews', icon: 'fa-calendar-check' },
        { label: t.sidebar.admin.reports, page: 'reports', icon: 'fa-chart-line' },
        { label: t.sidebar.admin.calendar, page: 'calendar', icon: 'fa-calendar-days' },
        { label: t.sidebar.admin.profile, page: 'profile', icon: 'fa-user' },
        { label: t.sidebar.admin.settings, page: 'settings', icon: 'fa-sliders' },
      ]
    : role === 'manager'
      ? [
          { label: t.sidebar.manager.dashboard, page: 'dashboard', icon: 'fa-house' },
          { label: t.sidebar.manager.candidates, page: 'candidates', icon: 'fa-users' },
          { label: t.sidebar.manager.reviews, page: 'reviews', icon: 'fa-star' },
          { label: t.sidebar.manager.calendar, page: 'calendar', icon: 'fa-calendar-days' },
          { label: t.sidebar.manager.chatbot, page: 'chatbot', icon: 'fa-robot' },
        ]
      : [
          { label: t.sidebar.candidate.dashboard, page: 'dashboard', icon: 'fa-house' },
          { label: t.sidebar.candidate.jobs, page: 'jobs', icon: 'fa-briefcase' },
          { label: t.sidebar.candidate.applications, page: 'applications', icon: 'fa-file-lines' },
          { label: t.sidebar.candidate.favorites, page: 'favorites', icon: 'fa-heart' },
          { label: t.sidebar.candidate.chatbot, page: 'chatbot', icon: 'fa-robot' },
          { label: t.sidebar.candidate.profile, page: 'profile', icon: 'fa-user' },
        ];

  return `
    <div class="app-shell">
      <aside class="sidebar">
        <a href="#" class="brand" data-page="dashboard">
          <span class="brand-badge"><i class="fa-solid fa-users"></i></span>
          <span>RhFlow AI</span>
        </a>
        <div class="sidebar-card">
          <strong>${user.name}</strong>
          <p>${role === 'admin' ? t.sidebar.admin.role : role === 'manager' ? t.sidebar.manager.role : t.sidebar.candidate.role}</p>
          <button class="btn-outline" data-action="logout" style="margin-top: .5rem;">${t.common.logout}</button>
        </div>
        <div class="nav-list">
          ${navItems.map((item) => `
            <button class="nav-item ${state.currentPage === item.page ? 'active' : ''}" data-page="${item.page}">
              <i class="fa-solid ${item.icon}"></i>
              <span>${item.label}</span>
            </button>
          `).join('')}
        </div>
      </aside>

      <main class="main-panel">
        <div class="main-header">
          <div>
            <div class="breadcrumb">${t.common.home} / ${getPageLabel(state.currentPage)}</div>
            <h2>${getPageLabel(state.currentPage)}</h2>
          </div>
          <div class="header-actions">
            <button class="btn-outline" data-action="toggle-theme"><i class="fa-solid ${state.theme === 'light' ? 'moon' : 'sun'}"></i></button>
            <button class="btn" data-action="go-jobs">${t.common.viewOffers}</button>
          </div>
        </div>
        <div class="content-area">
          ${renderPageContent(role)}
        </div>
      </main>
    </div>
  `;
}

function renderPageContent(role) {
  switch (state.currentPage) {
    case 'dashboard':
      return renderDashboard(role);
    case 'jobs':
      return renderJobsPage();
    case 'job-detail':
      return renderJobDetailPage();
    case 'favorites':
      return renderFavoritesPage();
    case 'applications':
      return renderApplicationsPage();
    case 'candidates':
      return renderCandidatesPage(role);
    case 'interviews':
      return renderInterviewsPage();
    case 'reports':
      return renderReportsPage();
    case 'calendar':
      return renderCalendarPage();
    case 'reviews':
      return renderReviewsPage();
    case 'chatbot':
      return renderChatbotPage();
    case 'profile':
      return renderProfilePage();
    case 'settings':
      return renderSettingsPage();
    case 'contact':
      return renderContactPage();
    case 'faq':
      return renderFaqPage();
    default:
      return renderNotFound();
  }
}

function renderDashboard(role) {
  const t = getText();
  if (role === 'admin') {
    return `
      <div class="metric-row">
        <div class="metric-card"><div class="label">${t.dashboard.admin.metrics.jobs}</div><div class="value">24</div></div>
        <div class="metric-card"><div class="label">${t.dashboard.admin.metrics.applications}</div><div class="value">184</div></div>
        <div class="metric-card"><div class="label">${t.dashboard.admin.metrics.interviews}</div><div class="value">17</div></div>
        <div class="metric-card"><div class="label">${t.dashboard.admin.metrics.conversion}</div><div class="value">68%</div></div>
      </div>
      <div class="grid-2">
        <div class="card">
          <div class="section-head"><h3>${t.dashboard.admin.pipeline}</h3><span class="badge success">${t.dashboard.admin.growth}</span></div>
          <div class="chart-bars">
            <div style="height: 45%"></div>
            <div style="height: 70%"></div>
            <div style="height: 82%"></div>
            <div style="height: 88%"></div>
            <div style="height: 92%"></div>
            <div style="height: 76%"></div>
          </div>
        </div>
        <div class="card">
          <div class="section-head"><h3>${t.dashboard.admin.notifications}</h3></div>
          <div class="timeline">
            <div class="timeline-item"><strong>2 nouveaux candidats</strong><p>Présélection validée par le manager.</p></div>
            <div class="timeline-item"><strong>Entretien prévu</strong><p>Product Designer Senior à 15h30.</p></div>
            <div class="timeline-item"><strong>Rapport prêt</strong><p>Analyse mensuelle disponible à l’export.</p></div>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="section-head"><h3>${t.dashboard.admin.latest}</h3><button class="btn-outline" data-page="candidates">${t.dashboard.admin.viewAll}</button></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>${t.dashboard.admin.table.candidate}</th><th>${t.dashboard.admin.table.role}</th><th>${t.dashboard.admin.table.status}</th><th>${t.dashboard.admin.table.date}</th></tr></thead>
            <tbody>
              <tr><td>Leila Kaddour</td><td>Product Designer Senior</td><td><span class="badge info">${t.dashboard.admin.status.review}</span></td><td>08/07</td></tr>
              <tr><td>Omar Haddad</td><td>Talent Acquisition Lead</td><td><span class="badge warning">${t.dashboard.admin.status.validate}</span></td><td>07/07</td></tr>
              <tr><td>Nadia Bensaid</td><td>HR Operations Analyst</td><td><span class="badge success">${t.dashboard.admin.status.validated}</span></td><td>06/07</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  if (role === 'manager') {
    return `
      <div class="metric-row">
        <div class="metric-card"><div class="label">${t.dashboard.manager.metrics.shortlisted}</div><div class="value">9</div></div>
        <div class="metric-card"><div class="label">${t.dashboard.manager.metrics.reviews}</div><div class="value">14</div></div>
        <div class="metric-card"><div class="label">${t.dashboard.manager.metrics.interviews}</div><div class="value">3</div></div>
        <div class="metric-card"><div class="label">${t.dashboard.manager.metrics.quality}</div><div class="value">91%</div></div>
      </div>
      <div class="grid-2">
        <div class="card">
          <div class="section-head"><h3>${t.dashboard.manager.validate}</h3></div>
          <div class="timeline">
            <div class="timeline-item"><strong>Leila Kaddour</strong><p>Profil high-potential, commentaire positif.</p></div>
            <div class="timeline-item"><strong>Amine R.</strong><p>À revoir pour la robustesse technique.</p></div>
          </div>
        </div>
        <div class="card">
          <div class="section-head"><h3>${t.dashboard.manager.calendar}</h3></div>
          <p>${t.dashboard.manager.today}</p>
        </div>
      </div>
    `;
  }

  return `
    <div class="metric-row">
      <div class="metric-card"><div class="label">${t.dashboard.candidate.metrics.favorites}</div><div class="value">${state.favorites.length}</div></div>
      <div class="metric-card"><div class="label">${t.dashboard.candidate.metrics.applications}</div><div class="value">${state.applications.length}</div></div>
      <div class="metric-card"><div class="label">${t.dashboard.candidate.metrics.progress}</div><div class="value">3 étapes</div></div>
      <div class="metric-card"><div class="label">${t.dashboard.candidate.metrics.score}</div><div class="value">88%</div></div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="section-head"><h3>${t.dashboard.candidate.recommended}</h3><button class="btn-outline" data-page="jobs">${t.dashboard.candidate.explore}</button></div>
        <div class="timeline">
          <div class="timeline-item"><strong>Product Designer Senior</strong><p>Match élevé avec votre profil</p></div>
          <div class="timeline-item"><strong>Talent Acquisition Lead</strong><p>Poste hybride en croissance</p></div>
        </div>
      </div>
      <div class="card">
        <div class="section-head"><h3>${t.dashboard.candidate.chatbot}</h3><button class="btn-outline" data-page="chatbot">${t.dashboard.candidate.open}</button></div>
        <p>${t.dashboard.candidate.help}</p>
      </div>
    </div>
  `;
}

function renderJobsPage() {
  const t = getText();
  const jobs = getJobs();
  return `
    <div class="card">
      <div class="section-head">
        <h3>${t.jobs.title}</h3>
        <span class="badge success">3 ${t.jobs.count}</span>
      </div>
      <div class="timeline">
        ${jobs.map((job) => `
          <div class="job-card">
            <div>
              <h4>${job.title}</h4>
              <div class="job-meta">${job.company} • ${job.location} • ${job.type}</div>
              <p>${job.description}</p>
              <div class="suggestions" style="margin-top: .55rem;">
                ${job.tags.map((tag) => `<span class="badge info">${tag}</span>`).join('')}
              </div>
            </div>
            <div class="header-actions">
              <button class="btn-outline" data-action="favorite" data-id="${job.id}">
                <i class="fa-${state.favorites.includes(job.id) ? 'solid' : 'regular'} fa-heart"></i>
              </button>
              <button class="btn" data-action="view-job" data-id="${job.id}">${t.jobs.view}</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderJobDetailPage() {
  const t = getText();
  const jobs = getJobs();
  const job = jobs.find((item) => item.id === state.selectedJobId) || jobs[0];
  return `
    <div class="card">
      <div class="section-head">
        <div>
          <h3>${job.title}</h3>
          <div class="job-meta">${job.company} • ${job.location} • ${job.salary}</div>
        </div>
        <button class="btn" data-action="apply" data-id="${job.id}">${t.jobs.apply}</button>
      </div>
      <p>${job.description}</p>
      <div class="suggestions" style="margin-top: .8rem;">
        ${job.tags.map((tag) => `<span class="badge info">${tag}</span>`).join('')}
      </div>
      <div class="grid-2" style="margin-top: 1rem;">
        <div class="card">
          <h4>${t.jobs.responsibilities}</h4>
          <ul>
            <li>Construire des parcours de recrutement premium.</li>
            <li>Créer de la cohérence entre RH, managers et candidats.</li>
            <li>Mesurer l’impact du processus avec des dashboards.</li>
          </ul>
        </div>
        <div class="card">
          <h4>${t.jobs.required}</h4>
          <ul>
            <li>Expérience en expérience utilisateur et design système.</li>
            <li>Capacité à travailler en mode produit.</li>
            <li>Bonne compréhension du monde SaaS et du recrutement.</li>
          </ul>
        </div>
      </div>
    </div>
  `;
}

function renderFavoritesPage() {
  const t = getText();
  const jobs = getJobs();
  const favorites = jobs.filter((job) => state.favorites.includes(job.id));
  if (!favorites.length) {
    return `<div class="empty-state">${t.jobs.empty}</div>`;
  }

  return `
    <div class="card">
      <div class="section-head"><h3>${t.jobs.favorites}</h3></div>
      <div class="timeline">
        ${favorites.map((job) => `
          <div class="job-card">
            <div>
              <h4>${job.title}</h4>
              <div class="job-meta">${job.company} • ${job.location}</div>
            </div>
            <button class="btn" data-action="view-job" data-id="${job.id}">${t.jobs.viewSingle}</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderApplicationsPage() {
  const t = getText();
  if (!state.applications.length) {
    return `<div class="empty-state">${t.applications.empty}</div>`;
  }

  return `
    <div class="card">
      <div class="section-head"><h3>${t.applications.title}</h3></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Poste</th><th>Statut</th><th>Date</th></tr></thead>
          <tbody>
            ${state.applications.map((appItem) => `
              <tr>
                <td>${appItem.role}</td>
                <td><span class="badge ${appItem.status.includes('Valid') ? 'success' : 'info'}">${appItem.status}</span></td>
                <td>${appItem.date}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderCandidatesPage(role) {
  const t = getText();
  const candidates = [
    { name: 'Leila Kaddour', role: 'Product Designer', score: '92%', stage: 'Présélection' },
    { name: 'Omar Haddad', role: 'Talent Acquisition Lead', score: '84%', stage: 'Entretien' },
    { name: 'Nadia Bensaid', role: 'HR Operations Analyst', score: '88%', stage: 'Finalisation' },
  ];

  return `
    <div class="card">
      <div class="section-head"><h3>${role === 'admin' ? t.candidates.adminTitle : t.candidates.managerTitle}</h3><button class="btn-outline">${t.candidates.export}</button></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>${t.candidates.name}</th><th>${t.candidates.step}</th><th>${t.candidates.score}</th><th>${t.candidates.step}</th></tr></thead>
          <tbody>
            ${candidates.map((candidate) => `
              <tr>
                <td>${candidate.name}</td>
                <td>${candidate.role}</td>
                <td>${candidate.score}</td>
                <td><span class="badge warning">${candidate.stage}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderInterviewsPage() {
  const t = getText();
  return `
    <div class="card">
      <div class="section-head"><h3>${t.interviews.title}</h3></div>
      <div class="timeline">
        <div class="timeline-item"><strong>15:30</strong><p>Entretien avec Leila Kaddour</p></div>
        <div class="timeline-item"><strong>16:30</strong><p>Discussion manager / Product Designer</p></div>
      </div>
    </div>
  `;
}

function renderReportsPage() {
  const t = getText();
  return `
    <div class="grid-2">
      <div class="card"><h3>${t.reports.title}</h3><p>Conversion de recrutement : 68%.</p></div>
      <div class="card"><h3>${t.reports.absence}</h3><p>Activité stable, 4 avis d’absences en attente.</p></div>
    </div>
  `;
}

function renderCalendarPage() {
  const t = getText();
  return `
    <div class="card">
      <div class="section-head"><h3>${t.calendar.title}</h3></div>
      <p>08/07 – Entretien RH<br/>09/07 – Validation manager<br/>10/07 – Feedback candidat</p>
    </div>
  `;
}

function renderReviewsPage() {
  const t = getText();
  return `
    <div class="card">
      <div class="section-head"><h3>${t.reviews.title}</h3></div>
      <div class="timeline">
        <div class="timeline-item"><strong>Leila Kaddour</strong><p>Profil très adapté, forte cohérence culturelle.</p></div>
        <div class="timeline-item"><strong>Omar Haddad</strong><p>Très bon niveau technique, à confirmer.</p></div>
      </div>
    </div>
  `;
}

function renderChatbotPage() {
  const t = getText();
  return `
    <div class="chat-shell">
      <div class="card">
        <h3>${t.chatbot.title}</h3>
        <p>${t.chatbot.help}</p>
        <div class="suggestions" style="margin-top: 1rem;">
          <button data-action="go-jobs">${t.chatbot.suggestions.jobs}</button>
          <button data-page="applications">${t.chatbot.suggestions.applications}</button>
          <button data-page="calendar">${t.chatbot.suggestions.calendar}</button>
        </div>
      </div>
      <div class="card">
        <div class="chat-thread">
          ${state.chatMessages.map((message) => `
            <div class="chat-msg ${message.role === 'user' ? 'user' : 'ai'}">${message.text}</div>
          `).join('')}
        </div>
        <form id="chat-form" style="margin-top: .8rem;">
          <div class="form-group">
            <textarea name="message" rows="3" placeholder="${t.chatbot.placeholder}"></textarea>
          </div>
          <button class="btn" type="submit">${t.chatbot.send}</button>
        </form>
      </div>
    </div>
  `;
}

function renderProfilePage() {
  const t = getText();
  return `
    <div class="card">
      <div class="section-head"><h3>${t.profile.title}</h3></div>
      <p>${t.profile.name} : ${state.currentUser.name}</p>
      <p>${t.profile.email} : ${state.currentUser.email}</p>
      <p>${t.profile.role} : ${state.currentUser.role}</p>
    </div>
  `;
}

function renderSettingsPage() {
  const t = getText();
  return `
    <div class="card">
      <div class="section-head"><h3>${t.settings.title}</h3></div>
      <div class="form-group">
        <label>${t.settings.language}</label>
        <select data-action="change-language" value="${state.language}">
          <option value="fr" ${state.language === 'fr' ? 'selected' : ''}>Français</option>
          <option value="en" ${state.language === 'en' ? 'selected' : ''}>English</option>
          <option value="ar" ${state.language === 'ar' ? 'selected' : ''}>العربية</option>
          <option value="de" ${state.language === 'de' ? 'selected' : ''}>Deutsch</option>
        </select>
      </div>
      <div class="form-group"><label>${t.settings.notifications}</label><select><option>Activées</option><option>Réduites</option></select></div>
      <button class="btn">${t.settings.save}</button>
    </div>
  `;
}

function renderContactPage() {
  const t = getText();
  return `
    <div class="card">
      <h3>${t.contact.title}</h3>
      <p>${t.contact.email}</p>
      <p>${t.contact.phone}</p>
    </div>
  `;
}

function renderFaqPage() {
  const t = getText();
  const faqItems = getFaqItems();
  return `
    <div class="card">
      <h3>${t.pageLabels.faq}</h3>
      ${faqItems.map((item) => `
        <div class="faq-item">
          <strong>${item.question}</strong>
          <p>${item.answer}</p>
        </div>
      `).join('')}
    </div>
  `;
}

function renderNotFound() {
  const t = getText();
  return `
    <div class="empty-state">
      <h3>${t.notFound.title}</h3>
      <p>${t.notFound.text}</p>
      <button class="btn" data-page="dashboard">${t.notFound.back}</button>
    </div>
  `;
}

function getPageLabel(page) {
  const t = getText();
  const labels = {
    landing: t.pageLabels.home,
    features: t.pageLabels.features,
    services: t.pageLabels.services,
    login: t.pageLabels.login,
    register: t.pageLabels.register,
    dashboard: t.pageLabels.dashboard,
    jobs: t.pageLabels.jobs,
    'job-detail': t.pageLabels.jobDetail,
    favorites: t.pageLabels.favorites,
    applications: t.pageLabels.applications,
    candidates: t.pageLabels.candidates,
    interviews: t.pageLabels.interviews,
    reports: t.pageLabels.reports,
    calendar: t.pageLabels.calendar,
    reviews: t.pageLabels.reviews,
    chatbot: t.pageLabels.chatbot,
    profile: t.pageLabels.profile,
    settings: t.pageLabels.settings,
    contact: t.pageLabels.contact,
    faq: t.pageLabels.faq,
  };
  return labels[page] || t.pageLabels.home;
}

app.addEventListener('click', handleClick);
app.addEventListener('change', handleChange);
app.addEventListener('submit', handleSubmit);

init();
