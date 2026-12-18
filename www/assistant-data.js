// Knowledge base for the Zoward assistant.
//
// EVERY answer here is taken from the Zoward company profile or from a page of
// this site. Nothing is invented. If a visitor asks something this file does not
// cover, the assistant says so and offers a real contact or a page link rather
// than guessing — on a credibility platform a confident wrong answer is worse
// than no answer.
//
// Each topic has: ids, trigger words, an answer in EN and FR, and optional links.
// Matching is word-overlap scoring in assistant.js, not a model, so the same
// answers appear every time.

var ZOWARD_ASSISTANT_CONTACT = 'info@zoward.org';

var ZOWARD_ASSISTANT_TOPICS = [
  {
    id: 'what-is',
    triggers: ['what is zoward', 'about zoward', 'who are you', 'what do you do', 'explain zoward',
               'what is this site', 'company', 'platform', 'overview'],
    triggersFr: ['quest-ce que zoward', 'a propos de zoward', 'presentation', 'plateforme', 'societe', 'entreprise'],
    en: 'Zoward is a cross-sector impact recognition platform. It identifies, recognizes and connects innovators, institutions and investors demonstrating meaningful economic, business, technological and community impact through innovation and measurable achievements.',
    fr: 'Zoward est une plateforme intersectorielle de reconnaissance de l’impact. Elle identifie, reconnaît et met en relation les innovateurs, les institutions et les investisseurs qui démontrent un impact économique, commercial, technologique et communautaire significatif.',
    links: [{ href: 'index.html#about', en: 'About Zoward', fr: 'À propos de Zoward' }]
  },
  {
    id: 'gap',
    triggers: ['gap', 'problem', 'why does zoward exist', 'what problem', 'purpose',
               'why zoward exists'],
    triggersFr: ['ecart', 'probleme', 'pourquoi zoward', 'raison detre', 'besoin du marche'],
    en: 'Across industries, real innovation and impact exist but are often under-recognized and disconnected from opportunity. At the same time investors, businesses and institutions are looking for credible work to support. The challenge is not a lack of recognition but the limited connection between demonstrated impact and the people, capital and institutions that can advance it.',
    fr: 'Dans tous les secteurs, l’innovation et l’impact existent mais restent souvent peu reconnus et déconnectés des opportunités. Dans le même temps, investisseurs, entreprises et institutions cherchent des travaux crédibles à soutenir. Le problème n’est pas le manque de reconnaissance mais le lien limité entre l’impact démontré et ceux qui peuvent le faire avancer.',
    links: [{ href: 'index.html#gap', en: 'The gap we close', fr: 'L’écart que nous comblons' }]
  },
  {
    id: 'areas',
    triggers: ['recognition areas', 'categories', 'award categories', 'four areas', 'which area',
               'what categories', 'areas', 'category'],
    triggersFr: ['domaines', 'domaines de reconnaissance', 'categories', 'quatre domaines', 'categorie'],
    en: 'There are four core recognition areas. Innovation & Business Impact, for products, services, technological advances and business solutions. Economic & Industry Impact, for contributions to economic growth, employment, market development and productivity. Organizational & Institutional Impact, for institutions whose operations and programs generate meaningful outcomes. Investment & Capital Impact, for investors whose capital allocation drives innovation and development.',
    fr: 'Il existe quatre domaines de reconnaissance. Innovation et impact commercial, pour les produits, services, avancées technologiques et solutions. Impact économique et sectoriel, pour la croissance économique, l’emploi, le développement des marchés et la productivité. Impact organisationnel et institutionnel, pour les institutions dont les activités produisent des résultats significatifs. Impact d’investissement et de capital, pour les investisseurs dont l’allocation de capital soutient l’innovation.',
    links: [{ href: 'guidelines.html', en: 'Evaluation criteria & process', fr: 'Critères et processus' }]
  },
  {
    id: 'criteria',
    triggers: ['criteria', 'how are you assessed', 'how do you evaluate', 'evaluation', 'assessed',
               'judging', 'what do you look for', 'framework', 'score'],
    triggersFr: ['criteres', 'evaluation', 'comment evaluez', 'cadre devaluation', 'notation', 'juge'],
    en: 'Every nomination, in every area, is assessed against the same framework: innovation and demonstrated excellence; economic value and contribution; practical application and measurable results; sustainability and potential for continued growth; contribution to industry or ecosystem development; and evidence supporting claimed achievements.',
    fr: 'Chaque candidature, dans chaque domaine, est évaluée selon le même cadre : innovation et excellence démontrée ; valeur et contribution économiques ; application pratique et résultats mesurables ; durabilité et potentiel de croissance ; contribution au secteur ou à l’écosystème ; et preuves à l’appui des réalisations annoncées.',
    links: [{ href: 'guidelines.html', en: 'Full criteria', fr: 'Critères complets' }]
  },
  {
    id: 'evidence',
    triggers: ['evidence', 'proof', 'documents', 'what counts as evidence', 'supporting', 'verify',
               'verification', 'documentation'],
    triggersFr: ['preuves', 'preuve', 'justificatifs', 'documents', 'verification', 'attester'],
    en: 'Evidence supporting claimed achievements is one of the core considerations in every assessment. Zoward’s approach is founded on demonstrated achievement, meaningful outcomes and supporting evidence. Structured assessment criteria, transparent evaluation and verification mechanisms are being established to protect the credibility and fairness of the programs.',
    fr: 'Les preuves à l’appui des réalisations sont l’une des considérations centrales de chaque évaluation. La démarche de Zoward repose sur la réalisation démontrée, les résultats significatifs et les preuves fournies. Des critères structurés, une évaluation transparente et des mécanismes de vérification sont en cours d’établissement.',
    links: [{ href: 'guidelines.html', en: 'Evidence standards', fr: 'Normes de preuve' }]
  },
  {
    id: 'apply',
    triggers: ['how do i apply', 'apply', 'nominate', 'nomination', 'register', 'registration',
               'submit', 'join', 'sign up', 'application', 'how to join', 'enter'],
    triggersFr: ['postuler', 'candidature', 'candidater', 'sinscrire', 'inscription', 'soumettre', 'deposer un dossier', 'proposer une candidature', 'comment participer'],
    en: 'You can nominate yourself, your organization, or another individual or institution, within the relevant recognition area. The process has four stages: you submit; Zoward’s recognition team reviews submissions on a rolling basis against the assessment framework; shortlisted nominees are notified ahead of the relevant Conference, Award Ceremony or Summit; and recognized impact creators gain visibility, credibility and access to the ecosystem. The form asks for a motivation letter as a PDF.',
    fr: 'Vous pouvez proposer votre candidature, celle de votre organisation, ou celle d’une autre personne ou institution, dans le domaine concerné. Le processus comporte quatre étapes : vous soumettez ; l’équipe de Zoward examine les dossiers au fil de l’eau selon le cadre d’évaluation ; les candidats retenus sont informés avant la Conférence, la Cérémonie ou le Sommet concerné ; puis les lauréats gagnent visibilité, crédibilité et accès à l’écosystème. Le formulaire demande une lettre de motivation au format PDF.',
    links: [{ href: 'registration.html', en: 'Nominate / Apply', fr: 'Proposer une candidature' },
            { href: 'guidelines.html', en: 'How it is reviewed', fr: 'Comment c’est évalué' }]
  },
  {
    id: 'eligibility',
    triggers: ['who can apply', 'eligible', 'eligibility', 'can i apply', 'am i eligible',
               'requirements', 'qualify', 'open to'],
    triggersFr: ['eligible', 'eligibilite', 'qui peut postuler', 'conditions', 'puis-je postuler', 'ouvert a'],
    en: 'Zoward recognizes three groups. Innovators: individuals introducing or implementing innovations that create economic or community value, including entrepreneurs, technology innovators and researchers. Institutions: established entities, including businesses, startups, government institutions and other organizations, whose products, services or initiatives demonstrate meaningful impact. Investors: individuals and entities providing capital to support business, innovation and economic development. Nominations are reviewed within whichever of the four recognition areas best matches the impact being demonstrated.',
    fr: 'Zoward reconnaît trois groupes. Les innovateurs : personnes qui introduisent ou mettent en œuvre des innovations créant une valeur économique ou communautaire, dont les entrepreneurs, innovateurs technologiques et chercheurs. Les institutions : entités établies, entreprises, startups, institutions publiques et autres organisations, dont les produits ou initiatives démontrent un impact significatif. Les investisseurs : personnes et entités apportant des capitaux au service de l’entreprise, de l’innovation et du développement économique.',
    links: [{ href: 'guidelines.html', en: 'Eligibility by area', fr: 'Éligibilité par domaine' }]
  },
  {
    id: 'deadline',
    triggers: ['deadline', 'when does it close', 'closing date', 'last date', 'cut off', 'dates',
               'when can i apply', 'still open'],
    triggersFr: ['date limite', 'delai', 'cloture', 'echeance', 'jusqua quand', 'dates'],
    en: 'Submissions are reviewed on a rolling basis rather than against a single closing date, and shortlisted nominees are notified ahead of the relevant event. I don’t have specific dates to give you — for current timing, email the team.',
    fr: 'Les dossiers sont examinés au fil de l’eau plutôt qu’à une date de clôture unique, et les candidats retenus sont prévenus avant l’événement concerné. Je n’ai pas de dates précises à vous donner — pour le calendrier actuel, écrivez à l’équipe.',
    contact: true
  },
  {
    id: 'cost',
    triggers: ['cost', 'fee', 'price', 'how much', 'pay', 'payment', 'free', 'charge'],
    triggersFr: ['cout', 'tarif', 'prix', 'frais', 'combien', 'payer', 'gratuit'],
    en: 'I don’t have pricing information to give you, so I’d rather not guess. The team can confirm anything about fees directly.',
    fr: 'Je n’ai pas d’information tarifaire à vous donner et je préfère ne pas deviner. L’équipe peut confirmer directement toute question de frais.',
    contact: true
  },
  {
    id: 'events',
    triggers: ['events', 'conference', 'summit', 'ceremony', 'award ceremony', 'programs',
               'when is the event', 'gathering'],
    triggersFr: ['evenements', 'conference', 'sommet', 'ceremonie', 'programmes', 'gala'],
    en: 'Zoward runs three engagement formats. Conferences: knowledge-sharing platforms with business presentations, innovation showcases, exhibitions and discussions. Award Ceremonies: the flagship recognition events celebrating demonstrated innovation, excellence and measurable impact. Summits: high-level gatherings of executives, institutional representatives, investors and innovators exploring major economic, technological and business opportunities.',
    fr: 'Zoward organise trois formats. Les conférences : plateformes de partage avec présentations, vitrines d’innovation, expositions et discussions. Les cérémonies de remise de prix : événements phares qui célèbrent l’innovation et l’impact mesurable. Les sommets : rencontres de haut niveau entre dirigeants, représentants institutionnels, investisseurs et innovateurs.',
    links: [{ href: 'index.html#programs', en: 'Programs', fr: 'Programmes' }]
  },
  {
    id: 'partner',
    triggers: ['partner', 'partnership', 'collaborate', 'become a partner', 'work with you', 'mou'],
    triggersFr: ['partenaire', 'partenariat', 'collaborer', 'devenir partenaire', 'travailler avec vous'],
    en: 'Partnerships are built around Zoward’s recognition programs, strategic engagements and ecosystem. Available formats include corporate sponsorships, recognition program partnerships, award category and program naming rights, conference and summit sponsorships, exhibition opportunities, and institutional and media partnerships.',
    fr: 'Les partenariats s’articulent autour des programmes de reconnaissance, des engagements stratégiques et de l’écosystème de Zoward. Les formats disponibles comprennent le parrainage d’entreprise, les partenariats de programme, les droits de dénomination de catégories, le parrainage de conférences et sommets, les opportunités d’exposition et les partenariats institutionnels et médias.',
    links: [{ href: 'partnerships.html', en: 'Partnership opportunities', fr: 'Opportunités de partenariat' }],
    contact: true
  },
  {
    id: 'sponsor',
    triggers: ['sponsor', 'sponsorship', 'fund', 'funding', 'invest in zoward', 'naming rights'],
    triggersFr: ['parrain', 'parrainage', 'sponsor', 'financer', 'financement', 'mecenat'],
    en: 'Sponsorship runs through the recognition programs and strategic engagements: corporate sponsorships, sponsored recognition initiatives, award category and program naming rights, conference and summit sponsorships, and brand activation opportunities.',
    fr: 'Le parrainage s’exerce via les programmes de reconnaissance et les engagements stratégiques : parrainage d’entreprise, initiatives parrainées, droits de dénomination de catégories et de programmes, parrainage de conférences et sommets, et activation de marque.',
    links: [{ href: 'partnerships.html', en: 'Become a sponsor', fr: 'Devenir parrain' }],
    contact: true
  },
  {
    id: 'difference',
    triggers: ['how are you different', 'differentiation', 'why zoward', 'awards company',
               'competitors', 'unique', 'not just awards'],
    triggersFr: ['difference', 'pourquoi zoward plutot', 'concurrents', 'ce qui vous distingue', 'pas un prix'],
    en: 'Zoward is not simply an awards company or an events business. Its differentiation is connecting credible impact recognition with strategic opportunity: rather than treating recognition as an isolated achievement, it is an entry point into visibility, discovery, relationships, investment, partnerships and collaboration. Recognition is not the destination — recognition is the bridge.',
    fr: 'Zoward n’est pas une simple société de récompenses ni une entreprise d’événementiel. Sa différence : relier une reconnaissance crédible à l’opportunité stratégique. La reconnaissance n’est pas une fin isolée mais une porte d’entrée vers la visibilité, les relations, l’investissement et la collaboration. La reconnaissance n’est pas la destination : elle est le pont.',
    links: [{ href: 'index.html#differentiation', en: 'What makes Zoward different', fr: 'Ce qui distingue Zoward' }]
  },
  {
    id: 'vision',
    triggers: ['vision', 'mission', 'ambition', 'long term', 'goal', 'future'],
    triggersFr: ['vision', 'mission', 'ambition', 'long terme', 'objectif', 'avenir'],
    en: 'The vision is to become a leading global platform for identifying, recognizing, amplifying and connecting meaningful impact across industries. The mission is to recognize innovators, institutions and investors demonstrating meaningful impact through innovation and measurable achievements, while facilitating strategic connections that advance their contributions. The long-term ambition is to evolve into a trusted impact credibility and intelligence ecosystem.',
    fr: 'La vision : devenir une plateforme mondiale de référence pour identifier, reconnaître, amplifier et relier l’impact significatif dans tous les secteurs. La mission : reconnaître les innovateurs, institutions et investisseurs qui démontrent un impact réel, tout en facilitant les connexions stratégiques. L’ambition de long terme : devenir un écosystème de confiance pour la crédibilité et l’intelligence de l’impact.',
    links: [{ href: 'index.html#about', en: 'Vision & mission', fr: 'Vision et mission' }]
  },
  {
    id: 'principle',
    triggers: ['principle', 'excellence is the standard', 'impact is the proof', 'values', 'philosophy',
               'believe'],
    triggersFr: ['principe', 'lexcellence est la norme', 'limpact en est la preuve', 'valeurs', 'philosophie'],
    en: 'The core brand principle is: Excellence is the Standard. Impact is the Proof. Zoward believes excellence should be demonstrated through meaningful outcomes rather than popularity, status or activity alone, so recognition is grounded in actual achievements, their significance and the value they create.',
    fr: 'Le principe de marque est : l’excellence est la norme, l’impact en est la preuve. Zoward considère que l’excellence doit se démontrer par des résultats significatifs plutôt que par la popularité, le statut ou l’activité seule. La reconnaissance repose donc sur les réalisations réelles et la valeur créée.',
    links: [{ href: 'index.html#principle', en: 'Core principle', fr: 'Principe fondamental' }]
  },
  {
    id: 'innovation-meaning',
    triggers: ['what counts as innovation', 'define innovation', 'only technology', 'is my work innovation',
               'two dimensions', 'economic value'],
    triggersFr: ['definition de linnovation', 'quest-ce que linnovation', 'seulement la technologie', 'deux dimensions', 'valeur economique'],
    en: 'Innovation is not limited to technology. It covers developed products, implemented services, improved business models, applied processes and practical solutions that address challenges, create opportunities or generate economic and community value. Zoward weighs two connected dimensions: the innovation itself, and the economic and community value it produces — revenue, employment, market development, productivity, investment or community outcomes. Recognition rests on practical application and demonstrated results rather than novelty alone.',
    fr: 'L’innovation ne se limite pas à la technologie. Elle couvre les produits développés, les services mis en œuvre, les modèles d’affaires améliorés et les solutions pratiques. Zoward considère deux dimensions liées : l’innovation elle-même et la valeur économique et communautaire qu’elle produit — revenus, emplois, marchés, productivité, investissement. La reconnaissance repose sur l’application pratique et les résultats, non sur la seule nouveauté.',
    links: [{ href: 'index.html#philosophy', en: 'Innovation & impact philosophy', fr: 'Philosophie de l’impact' }]
  },
  {
    id: 'recipients',
    triggers: ['winners', 'recipients', 'who has won', 'past winners', 'laureates', 'awarded',
               'won', 'winner', 'last year', 'previous winners'],
    triggersFr: ['laureats', 'gagnants', 'qui a gagne', 'anciens laureats', 'palmares'],
    en: 'Recipients will be listed on the Award Recipients page following Zoward’s Award Ceremonies, together with the impact they demonstrated. That page is marked coming soon, so there is nothing published yet.',
    fr: 'Les lauréats seront présentés sur la page des lauréats après les cérémonies de Zoward, avec l’impact qu’ils ont démontré. Cette page est annoncée comme à venir : rien n’est encore publié.',
    links: [{ href: 'recipients.html', en: 'Award recipients', fr: 'Lauréats' }]
  },
  {
    id: 'team',
    triggers: ['team', 'who runs', 'founder', 'leadership', 'ceo', 'staff', 'people'],
    triggersFr: ['equipe', 'fondateur', 'direction', 'qui dirige', 'personnel'],
    en: 'The leadership team is listed on the Meet Our Team page, which also carries the advisory board when members are added.',
    fr: 'L’équipe de direction est présentée sur la page de l’équipe, qui accueille également le conseil consultatif.',
    links: [{ href: 'founders.html', en: 'Meet our team', fr: 'Notre équipe' }]
  },
  {
    id: 'contact',
    triggers: ['contact', 'email', 'reach you', 'phone', 'talk to someone', 'speak to a human',
               'get in touch', 'address', 'where are you'],
    triggersFr: ['contact', 'courriel', 'email', 'joindre', 'telephone', 'parler a quelquun', 'ou etes-vous', 'adresse'],
    en: 'You can reach the team by email, and I can pass your details along if you’d prefer they contact you.',
    fr: 'Vous pouvez joindre l’équipe par courriel, et je peux transmettre vos coordonnées si vous préférez qu’elle vous contacte.',
    contact: true,
    offerLead: true
  }
];

// Shown as tappable starters when the panel opens.
var ZOWARD_ASSISTANT_SUGGESTIONS = [
  { en: 'What is Zoward?', fr: 'Qu’est-ce que Zoward ?', topic: 'what-is' },
  { en: 'How do I apply?', fr: 'Comment postuler ?', topic: 'apply' },
  { en: 'What are the recognition areas?', fr: 'Quels sont les domaines ?', topic: 'areas' },
  { en: 'How is impact assessed?', fr: 'Comment l’impact est-il évalué ?', topic: 'criteria' },
  { en: 'Partnership options', fr: 'Options de partenariat', topic: 'partner' }
];

var ZOWARD_ASSISTANT_STRINGS = {
  en: {
    title: 'Zoward Assistant',
    subtitle: 'Answers about recognition, applying and partnership',
    open: 'Open the Zoward assistant',
    close: 'Close the assistant',
    placeholder: 'Ask about recognition, applying, partnership…',
    send: 'Send',
    greeting: 'Hello. I can answer questions about Zoward’s recognition areas, how nominations are assessed, how to apply, and partnership options. What would you like to know?',
    unknown: 'I don’t have a reliable answer to that one, and I’d rather not guess — Zoward’s whole point is that claims should be backed by evidence. The team can answer it properly.',
    leadIntro: 'Leave your name and email and the team will follow up.',
    leadName: 'Your name',
    leadEmail: 'Your email',
    leadSend: 'Send to the team',
    leadDone: 'Thank you. Your details are with the team and someone will be in touch.',
    leadBadEmail: 'That email address doesn’t look right — could you check it?',
    emailUs: 'Email the team',
    thinking: 'Thinking…',
    disclaimer: 'Automated assistant. For anything binding, email the team.'
  },
  fr: {
    title: 'Assistant Zoward',
    subtitle: 'Réponses sur la reconnaissance, les candidatures et les partenariats',
    open: 'Ouvrir l’assistant Zoward',
    close: 'Fermer l’assistant',
    placeholder: 'Posez une question sur la reconnaissance, les candidatures…',
    send: 'Envoyer',
    greeting: 'Bonjour. Je peux répondre à vos questions sur les domaines de reconnaissance de Zoward, l’évaluation des candidatures, la procédure et les partenariats. Que souhaitez-vous savoir ?',
    unknown: 'Je n’ai pas de réponse fiable à cette question et je préfère ne pas deviner — toute la démarche de Zoward repose sur des affirmations étayées. L’équipe pourra vous répondre précisément.',
    leadIntro: 'Laissez votre nom et votre courriel : l’équipe vous recontactera.',
    leadName: 'Votre nom',
    leadEmail: 'Votre courriel',
    leadSend: 'Envoyer à l’équipe',
    leadDone: 'Merci. Vos coordonnées ont été transmises à l’équipe, qui vous contactera.',
    leadBadEmail: 'Cette adresse ne semble pas valide — pouvez-vous la vérifier ?',
    emailUs: 'Écrire à l’équipe',
    thinking: 'Réflexion…',
    disclaimer: 'Assistant automatisé. Pour tout engagement, écrivez à l’équipe.'
  }
};

// Chat leads, stored like the other admin data.
var ZOWARD_LEADS_KEY = 'zoward_chat_leads';

function zowardLoadLeads() {
  try {
    var raw = localStorage.getItem(ZOWARD_LEADS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return null;
  }
}

function zowardSaveLead(lead) {
  try {
    var list = zowardLoadLeads() || [];
    list.unshift(lead);
    localStorage.setItem(ZOWARD_LEADS_KEY, JSON.stringify(list));
    return true;
  } catch (e) {
    return false;
  }
}
