/* Zoward site language switch (English / French).
   Translates the page text in place using the dictionary below, remembers the choice,
   and keeps watching the page so content added by other scripts is translated too. */
(function () {
  'use strict';

  var KEY = 'zoward_lang';
  var NB = '\u00a0';
  var DICT = {
 "About": "À propos",
 "Focus Areas": "Domaines d’action",
 "Programs": "Programmes",
 "News & Updates": "Actualités",
 "Join the Ecosystem": "Rejoindre l’écosystème",
 "Excellence is the Standard": "L’excellence est la norme",
 "Excellence is the Standard. Impact is the Proof.": "L’excellence est la norme. L’impact en est la preuve.",
 "Excellence is the standard. Impact is the proof.": "L’excellence est la norme. L’impact en est la preuve.",
 "Innovation & Impact Recognition Platform": "Plateforme de reconnaissance de l’innovation et de l’impact",
 "Explore": "Explorer",
 "Meet the Team": "Rencontrer l’équipe",
 "Platform": "Plateforme",
 "Nominations": "Nominations",
 "Connect": "Contact",
 "© 2026 Zoward. All rights reserved.": "© 2026 Zoward. Tous droits réservés.",
 "Partnerships": "Partenariats",
 "About Partnerships": "À propos des partenariats",
 "Zoward: Innovation & Impact Recognition Platform": "Zoward : plateforme de reconnaissance de l’innovation et de l’impact",
 "Switch language": "Changer de langue",
 "Explore Our Programs": "Découvrir nos programmes",
 "About Zoward": "À propos de Zoward",
 "Impact is the proof": "L’impact est la preuve",
 "Zoward is a cross-sector impact recognition platform that identifies, recognizes, and connects individuals, organizations, institutions, and investors creating meaningful economic, technological, business, and institutional impact. Through structured recognition programs and strategic connections, Zoward makes meaningful impact more visible, credible, and discoverable, while opening the right doors for the people and institutions behind it.": "Zoward est une plateforme intersectorielle de reconnaissance de l’impact. Elle repère, reconnaît et met en relation les personnes, organisations, institutions et investisseurs dont l’action produit un impact économique, technologique, entrepreneurial et institutionnel réel. Grâce à des programmes de reconnaissance structurés et à des mises en relation stratégiques, Zoward rend cet impact plus visible, plus crédible et plus facile à repérer, tout en ouvrant les bonnes portes à ceux qui le portent.",
 "Vision": "Vision",
 "Mission": "Mission",
 "To identify, recognize, and connect individuals, organizations, institutions, and investors creating meaningful impact through credible recognition and strategic collaboration.": "Repérer, reconnaître et mettre en relation les personnes, organisations, institutions et investisseurs qui créent un impact significatif, grâce à une reconnaissance crédible et à une collaboration stratégique.",
 "The Gap We Close": "L’écart que nous comblons",
 "Impact shouldn't be invisible": "L’impact ne devrait pas rester invisible",
 "Across industries, significant excellence and impact exist, but they are often fragmented, under-recognized, and disconnected from opportunity. Individuals and organizations creating meaningful impact may have strong achievements that go unseen beyond their immediate sectors and networks, while investors, institutions, and policymakers are looking for credible people and opportunities to support.": "Dans tous les secteurs, l’excellence et l’impact existent bel et bien, mais ils restent souvent fragmentés, peu reconnus et déconnectés des opportunités. Des personnes et des organisations aux réalisations solides peuvent rester inconnues au-delà de leur secteur et de leur réseau immédiats, alors que investisseurs, institutions et décideurs publics cherchent des acteurs crédibles à soutenir.",
 "The problem isn't simply a lack of recognition.": "Le problème n’est pas seulement un manque de reconnaissance.",
 "It's the missing bridge between demonstrated impact and the people, capital, institutions, and opportunities that can help that impact grow. Zoward exists to build that bridge.": "Il manque un pont entre l’impact démontré et les personnes, les capitaux, les institutions et les opportunités capables de le faire grandir. Zoward existe pour construire ce pont.",
 "Zoward's Role": "Le rôle de Zoward",
 "How we bridge the gap": "Comment nous comblons cet écart",
 "Zoward bridges this gap by identifying meaningful impact, recognizing demonstrated excellence, and connecting recognized impact creators with relevant stakeholders and opportunities.": "Zoward comble cet écart en repérant l’impact significatif, en reconnaissant l’excellence démontrée et en mettant les créateurs d’impact reconnus en relation avec les parties prenantes et les opportunités qui comptent.",
 "Impact": "Impact",
 "Recognition": "Reconnaissance",
 "Credibility": "Crédibilité",
 "Discovery": "Découverte",
 "Connection": "Mise en relation",
 "Collaboration": "Collaboration",
 "Visibility": "Visibilité",
 "Greater Impact": "Impact accru",
 "Core Brand Principle": "Principe fondateur de la marque",
 "Zoward believes excellence should be demonstrated through meaningful outcomes. Recognition therefore looks beyond visibility, popularity, status, or activity, and asks:": "Zoward considère que l’excellence doit se démontrer par des résultats concrets. La reconnaissance va donc au-delà de la visibilité, de la popularité, du statut ou de l’activité, et pose les questions suivantes :",
 "What was achieved?": "Qu’a-t-on accompli ?",
 "What changed?": "Qu’est-ce qui a changé ?",
 "Who benefited?": "Qui en a bénéficié ?",
 "How significant was the change?": "Quelle est l’ampleur du changement ?",
 "What evidence demonstrates the impact?": "Quelles preuves démontrent l’impact ?",
 "Core Focus Areas": "Domaines d’action principaux",
 "Where we recognize impact": "Là où nous reconnaissons l’impact",
 "Four registers of measurable excellence, each tracked and elevated on its own terms.": "Quatre registres d’excellence mesurable, chacun suivi et valorisé selon ses propres critères.",
 "Recognizing breakthrough innovation and the builders driving technological progress.": "Reconnaître les innovations de rupture et les bâtisseurs qui font avancer la technologie.",
 "Business & Entrepreneurial Impact": "Impact entrepreneurial et économique",
 "Celebrating entrepreneurs and business leaders creating measurable economic impact.": "Célébrer les entrepreneurs et dirigeants d’entreprise qui créent un impact économique mesurable.",
 "Elevating executives and institutions setting the standard for organizational excellence.": "Valoriser les dirigeants et les institutions qui fixent la norme en matière d’excellence organisationnelle.",
 "Emerging Impact Leaders": "Leaders émergents de l’impact",
 "Spotlighting the next generation of leaders shaping tomorrow's impact landscape.": "Mettre en lumière la prochaine génération de leaders qui façonne l’impact de demain.",
 "What Zoward Does": "Ce que fait Zoward",
 "Four functions, one platform": "Quatre fonctions, une seule plateforme",
 "Impact Recognition": "Reconnaissance de l’impact",
 "Identifies and recognizes individuals, organizations, institutions, and investors demonstrating meaningful impact.": "Repère et reconnaît les personnes, organisations, institutions et investisseurs dont l’impact est significatif.",
 "Credibility & Visibility": "Crédibilité et visibilité",
 "Creates recognition and visibility that make demonstrated achievements more credible and discoverable.": "Crée une reconnaissance et une visibilité qui rendent les réalisations démontrées plus crédibles et plus faciles à repérer.",
 "Strategic Connection": "Mise en relation stratégique",
 "Connects recognized impact creators with relevant investors, businesses, institutions, and policymakers.": "Met les créateurs d’impact reconnus en relation avec les investisseurs, entreprises, institutions et décideurs pertinents.",
 "Ecosystem Development": "Développement de l’écosystème",
 "Builds relationships across sectors, creating opportunities for collaboration, investment, and knowledge exchange.": "Tisse des liens entre les secteurs et crée des occasions de collaboration, d’investissement et d’échange de connaissances.",
 "Platform Programs": "Programmes de la plateforme",
 "How recognition comes to life": "Comment la reconnaissance prend vie",
 "Conference": "Conférence",
 "Award Ceremony": "Cérémonie de remise des prix",
 "Formal recognition": "Reconnaissance officielle",
 "Honoring individuals and organizations setting the impact standard.": "Honorer les personnes et les organisations qui fixent la norme en matière d’impact.",
 "Summit": "Sommet",
 "Strategic gathering": "Rencontre stratégique",
 "High-level convenings for institutional and executive leadership.": "Des rassemblements de haut niveau pour les dirigeants institutionnels et exécutifs.",
 "The Zoward Value Chain": "La chaîne de valeur de Zoward",
 "Recognition is only the beginning": "La reconnaissance n’est qu’un début",
 "Zoward's value doesn't end with recognition. Recognition creates a credible entry point into a wider network of people, institutions, capital, and opportunities.": "La valeur de Zoward ne s’arrête pas à la reconnaissance. Elle ouvre une porte d’entrée crédible vers un vaste réseau de personnes, d’institutions, de capitaux et d’opportunités.",
 "Zoward Ecosystem": "L’écosystème Zoward",
 "Two groups, one network": "Deux groupes, un seul réseau",
 "Zoward brings together two interconnected groups, creating meaningful connections between those creating impact and those who can support, scale, finance, partner with, or benefit from it.": "Zoward réunit deux groupes complémentaires et crée des liens utiles entre ceux qui produisent de l’impact et ceux qui peuvent le soutenir, le développer, le financer, s’y associer ou en bénéficier.",
 "Impact Creators": "Créateurs d’impact",
 "Entrepreneurs": "Entrepreneurs",
 "Technology innovators": "Innovateurs technologiques",
 "Businesses": "Entreprises",
 "Organizations": "Organisations",
 "Institutions": "Institutions",
 "Investors": "Investisseurs",
 "Strategic Connectors": "Connecteurs stratégiques",
 "Corporates": "Grands groupes",
 "Government": "Gouvernement",
 "Strategic partners": "Partenaires stratégiques",
 "Differentiation": "Différenciation",
 "Zoward is not simply an awards company, media platform, directory, or events business. Its differentiation lies in connecting recognition with strategic opportunity.": "Zoward n’est pas une simple société de prix, un média, un annuaire ou une entreprise événementielle. Sa différence tient à sa capacité à relier la reconnaissance à des opportunités stratégiques.",
 "Recognition is not the destination.": "La reconnaissance n’est pas la destination.",
 "Recognition is the bridge.": "La reconnaissance est le pont.",
 "Zoward Positioning Statement": "Positionnement de Zoward",
 "Engage as a corporate, government, or institutional partner": "Devenez partenaire en tant qu’entreprise, gouvernement ou institution",
 "Corporate Sponsorships": "Parrainages d’entreprise",
 "Category Naming Rights": "Droits de dénomination de catégories",
 "Conference & Summit Sponsorships": "Parrainage de conférences et de sommets",
 "Media Partnerships": "Partenariats médias",
 "Ecosystem & Collaboration Programs": "Programmes d’écosystème et de collaboration",
 "Leadership": "Direction",
 "Meet Our": "Notre",
 "Team": "équipe",
 "A founding structure built for global scale, pairing strategic authority with operational, financial, creative, and marketing execution.": "Une structure fondatrice pensée pour l’échelle mondiale, qui allie autorité stratégique et exécution opérationnelle, financière, créative et marketing.",
 "The People Behind Zoward": "Les personnes derrière Zoward",
 "Leadership Team": "Équipe dirigeante",
 "Five founders, one shared standard: excellence measured by demonstrable impact.": "Cinq fondateurs, une même exigence : une excellence mesurée par l’impact démontrable.",
 "This browser can't access local storage from this page. Showing default team info instead of admin edits. Try Firefox, or serve these files through a local web server, for full syncing.": "Ce navigateur ne peut pas accéder au stockage local depuis cette page. Les informations par défaut de l’équipe s’affichent à la place des modifications de l’administrateur. Essayez Firefox, ou servez ces fichiers depuis un serveur web local, pour une synchronisation complète.",
 "Back to Zoward": "Retour à Zoward",
 "Explore the rest of the platform": "Explorer le reste de la plateforme",
 "Return to Homepage": "Retour à l’accueil",
 "Founder & CEO": "Fondateur et directeur général",
 "COO": "Direction des opérations",
 "CSO": "Direction de la stratégie",
 "CFO": "Direction financière",
 "CMO": "Direction du marketing",
 "Leads operations, business development, and partnership execution across the platform.": "Pilote les opérations, le développement commercial et la mise en œuvre des partenariats sur toute la plateforme.",
 "Directs strategy, creative direction, and brand across every Zoward touchpoint.": "Dirige la stratégie, la direction créative et la marque à chaque point de contact de Zoward.",
 "Oversees financial strategy, sustainability, and institutional accountability for the platform.": "Supervise la stratégie financière, la pérennité et la redevabilité institutionnelle de la plateforme.",
 "Leads marketing, visibility, and outward-facing communication across all Zoward markets and channels.": "Dirige le marketing, la visibilité et la communication externe sur l’ensemble des marchés et canaux de Zoward.",
 "This browser can't access local storage from this page (common when opening files directly in some browsers, like Chrome, via": "Ce navigateur ne peut pas accéder au stockage local depuis cette page (fréquent lorsqu’on ouvre des fichiers directement dans certains navigateurs, comme Chrome, via",
 "). Showing default posts instead of what may have been published in the admin panel. Try Firefox, or serve these files through a local web server, for full syncing.": "). Les articles par défaut s’affichent à la place de ceux publiés dans le panneau d’administration. Essayez Firefox, ou servez ces fichiers depuis un serveur web local, pour une synchronisation complète.",
 "More Updates": "Plus d’actualités",
 "Latest post": "Derniers articles",
 "No news posts yet.": "Aucune actualité publiée pour le moment.",
 "← Back to News & Updates": "← Retour aux actualités",
 "Back to News & Updates": "Retour aux actualités",
 "← All News & Updates": "← Toutes les actualités",
 "Post": "Article",
 "Post not found": "Article introuvable",
 "This post may have been removed, or the link is out of date.": "Cet article a peut-être été supprimé, ou le lien n’est plus à jour.",
 "This post could not be found. It may have been removed.": "Cet article est introuvable. Il a peut-être été supprimé.",
 "Watch the video →": "Regarder la vidéo →",
 "Zoward News": "Actualités Zoward",
 "Announcements": "Annonces",
 "Impact Stories": "Histoires d’impact",
 "Partner News": "Actualités des partenaires",
 "Event Recaps": "Retours sur événements",
 "Applications open across all four focus areas ahead of this year's Award Ceremony.": "Les candidatures sont ouvertes dans les quatre domaines d’action avant la cérémonie de remise des prix de cette année.",
 "The nomination window stays open ahead of this year's Award Ceremony, where recognized impact creators will be formally honored on the Zoward stage. Submissions are evaluated against Zoward's core brand principle: what was achieved, what changed, who benefited, and what evidence demonstrates the impact.": "La période de candidature reste ouverte jusqu’à la cérémonie de remise des prix de cette année, où les créateurs d’impact reconnus seront officiellement honorés sur la scène de Zoward. Les dossiers sont évalués selon le principe fondateur de Zoward : ce qui a été accompli, ce qui a changé, qui en a bénéficié et quelles preuves démontrent l’impact.",
 "Zoward's recognition team will review submissions on a rolling basis, with shortlists announced in the weeks leading up to the ceremony.": "L’équipe de reconnaissance de Zoward examinera les dossiers au fil de l’eau. Les listes restreintes seront annoncées dans les semaines précédant la cérémonie.",
 "What sets institutional-grade impact apart, and how it is evaluated.": "Ce qui distingue un impact de niveau institutionnel, et comment il est évalué.",
 "Unlike individual recognition tracks, this register looks at systemic outcomes: how an institution's leadership, structure, and programs translate into economic or technological impact at scale. Evaluators look past visibility and activity, asking instead what actually changed and who benefited.": "Contrairement aux parcours de reconnaissance individuels, ce registre s’intéresse aux résultats systémiques : comment la direction, la structure et les programmes d’une institution se traduisent en impact économique ou technologique à grande échelle. Les évaluateurs regardent au-delà de la visibilité et de l’activité, et demandent ce qui a réellement changé et qui en a bénéficié.",
 "Organizations recognized in this register gain access to Zoward's Strategic Connectors network, opening pathways to institutional partners, government bodies, and cross-sector collaboration opportunities.": "Les organisations reconnues dans ce registre accèdent au réseau des connecteurs stratégiques de Zoward, ce qui ouvre la voie à des partenaires institutionnels, à des organismes publics et à des collaborations intersectorielles.",
 "Zoward welcomes new government partners": "Zoward accueille de nouveaux partenaires gouvernementaux",
 "Expanding the credibility infrastructure across East Africa.": "Élargir l’infrastructure de crédibilité en Afrique de l’Est.",
 "Zoward is expanding its network of government partnerships across East Africa, strengthening the credibility infrastructure that connects recognized impact creators with institutional and public-sector opportunities.": "Zoward étend son réseau de partenariats gouvernementaux en Afrique de l’Est et renforce l’infrastructure de crédibilité qui relie les créateurs d’impact reconnus aux opportunités institutionnelles et du secteur public.",
 "These partnerships form part of Zoward's broader Strategic Connectors ecosystem, alongside corporate and investor partners, and are aimed at making recognized impact more discoverable to the people and institutions positioned to support it.": "Ces partenariats s’inscrivent dans l’écosystème plus large des connecteurs stratégiques de Zoward, aux côtés des partenaires d’entreprise et des investisseurs. Ils visent à rendre l’impact reconnu plus facile à repérer pour les personnes et les institutions en mesure de le soutenir.",
 "More details on specific partner announcements will follow as agreements are finalized.": "D’autres détails sur chaque annonce de partenaire suivront à mesure que les accords seront finalisés.",
 "Guidelines": "Lignes directrices",
 "Recognition Guidelines": "Lignes directrices de reconnaissance",
 "How Zoward evaluates impact, who is eligible, and what the nomination process looks like.": "Comment Zoward évalue l’impact, qui peut candidater et comment se déroule le processus de candidature.",
 "Zoward believes excellence should be demonstrated through meaningful outcomes. Recognition looks beyond visibility, popularity, status, or activity. Every submission, in every focus area, is evaluated against the same five questions.": "Zoward considère que l’excellence doit se démontrer par des résultats concrets. La reconnaissance va au-delà de la visibilité, de la popularité, du statut ou de l’activité. Chaque dossier, dans chaque domaine d’action, est évalué selon les mêmes cinq questions.",
 "Eligibility by Focus Area": "Admissibilité par domaine d’action",
 "Where your work fits": "Où se situe votre travail",
 "Nominations are reviewed within one of Zoward's four core focus areas. Choose the one that best matches the impact being demonstrated.": "Les candidatures sont examinées dans l’un des quatre domaines d’action principaux de Zoward. Choisissez celui qui correspond le mieux à l’impact démontré.",
 "Breakthrough innovation and the builders driving measurable technological progress.": "Innovations de rupture et bâtisseurs qui font progresser la technologie de façon mesurable.",
 "Entrepreneurs and business leaders creating measurable economic impact.": "Entrepreneurs et dirigeants d’entreprise qui créent un impact économique mesurable.",
 "Executives and institutions setting the standard for organizational excellence.": "Dirigeants et institutions qui fixent la norme en matière d’excellence organisationnelle.",
 "The next generation of leaders shaping tomorrow's impact landscape.": "La prochaine génération de leaders qui façonne l’impact de demain.",
 "Evidence Standards": "Critères de preuve",
 "What counts as evidence": "Ce qui compte comme preuve",
 "Zoward does not evaluate based on visibility or popularity alone. Nominations should include verifiable evidence such as outcome data, documented outputs, third-party validation, or measurable before-and-after impact. Claims without supporting evidence are not shortlisted, regardless of how significant they sound.": "Zoward n’évalue pas sur la seule base de la visibilité ou de la popularité. Les candidatures doivent comporter des preuves vérifiables : données de résultats, réalisations documentées, validation par des tiers ou impact mesurable avant et après. Les affirmations sans preuve à l’appui ne sont pas retenues, quelle que soit leur importance apparente.",
 "Nomination Process": "Processus de candidature",
 "How a nomination moves forward": "Comment avance une candidature",
 "Submit": "Soumettre",
 "Nominate yourself, your organization, or another individual or institution within the relevant focus area.": "Présentez votre candidature, celle de votre organisation ou celle d’une autre personne ou institution, dans le domaine d’action concerné.",
 "Review": "Examen",
 "Zoward's recognition team reviews submissions on a rolling basis against the core evaluation questions.": "L’équipe de reconnaissance de Zoward examine les dossiers au fil de l’eau, à la lumière des questions d’évaluation fondamentales.",
 "Shortlist": "Présélection",
 "Shortlisted nominees are notified ahead of the relevant Conference, Award Ceremony, or Summit.": "Les candidats présélectionnés sont avertis avant la conférence, la cérémonie de remise des prix ou le sommet concerné.",
 "Recognized impact creators gain visibility, credibility, and access to Zoward's Strategic Connectors network.": "Les créateurs d’impact reconnus gagnent en visibilité et en crédibilité, et accèdent au réseau des connecteurs stratégiques de Zoward.",
 "Ready to begin": "Prêt à commencer",
 "Registration": "Inscription",
 "Join the Zoward Ecosystem": "Rejoindre l’écosystème Zoward",
 "A few details to get you into the network of impact creators and strategic connectors.": "Quelques informations pour vous intégrer au réseau des créateurs d’impact et des connecteurs stratégiques.",
 "Create Profile": "Créer un profil",
 "Personal Details": "Informations personnelles",
 "Organization Details": "Informations sur l’organisation",
 "Focus & Role": "Domaine et rôle",
 "Summary": "Récapitulatif",
 "Receipt": "Confirmation",
 "Step 1 of 5": "Étape 1 sur 5",
 "Step 2 of 5": "Étape 2 sur 5",
 "Step 3 of 5": "Étape 3 sur 5",
 "Step 4 of 5": "Étape 4 sur 5",
 "Step 5 of 5": "Étape 5 sur 5",
 "Your Personal Details": "Vos informations personnelles",
 "First Name": "Prénom",
 "Last Name": "Nom",
 "Email Address": "Adresse e-mail",
 "Phone Number": "Numéro de téléphone",
 "Next": "Suivant",
 "Organization / Business Name": "Nom de l’organisation ou de l’entreprise",
 "Your Role / Title": "Votre fonction",
 "Country": "Pays",
 "City": "Ville",
 "Back": "Retour",
 "Focus Area & Ecosystem Role": "Domaine d’action et rôle dans l’écosystème",
 "Breakthrough innovation and technology builders.": "Innovation de rupture et bâtisseurs de technologie.",
 "Entrepreneurs creating measurable economic value.": "Entrepreneurs qui créent une valeur économique mesurable.",
 "Institutional excellence and executive leadership.": "Excellence institutionnelle et leadership exécutif.",
 "The next generation shaping tomorrow's impact.": "La nouvelle génération qui façonne l’impact de demain.",
 "I am joining as a": "Je rejoins l’écosystème en tant que",
 "Impact Creator": "Créateur d’impact",
 "Strategic Connector": "Connecteur stratégique",
 "Review Your Details": "Vérifiez vos informations",
 "Application submitted": "Candidature envoyée",
 "Your application and motivation letter have been received. Zoward's team reviews each one against demonstrated achievement and supporting evidence, and will follow up by email with next steps.": "Votre candidature et votre lettre de motivation ont bien été reçues. L’équipe de Zoward examine chaque dossier à la lumière des réalisations démontrées et des preuves fournies, et vous recontactera par courriel.",
 "Name": "Nom",
 "Email": "E-mail",
 "Phone": "Téléphone",
 "Organization": "Organisation",
 "Role / Title": "Fonction",
 "Location": "Localisation",
 "Focus Area": "Domaine d’action",
 "Joining As": "Rejoint en tant que",
 "Community": "Communauté",
 "Feed": "Fil d’actualité",
 "My Favorites": "Mes favoris",
 "Direct": "Messages",
 "Stats": "Statistiques",
 "Profile": "Profil",
 "Settings": "Paramètres",
 "Contacts": "Contacts",
 "View All": "Tout voir",
 "Ecosystem Highlights": "À la une de l’écosystème",
 "Popular": "Populaires",
 "Latest": "Récents",
 "Requests": "Demandes",
 "Suggestions for you": "Suggestions pour vous",
 "Members active in the ecosystem this week": "Membres actifs dans l’écosystème cette semaine",
 "Add Story": "Ajouter",
 "wants to connect with you": "souhaite entrer en contact avec vous",
 "Accept": "Accepter",
 "Decline": "Refuser",
 "read more": "lire la suite",
 "Proud to share the creative direction behind this year's Award Ceremony brand identity.": "Fier de partager la direction créative derrière l’identité visuelle de la cérémonie de remise des prix de cette année.",
 "A look at how we evaluate financial sustainability across recognized institutions.": "Un regard sur la façon dont nous évaluons la viabilité financière des institutions reconnues.",
 "Behind the scenes of our partner outreach this quarter.": "Dans les coulisses de notre démarche auprès des partenaires ce trimestre.",
 "Kampala, Uganda": "Kampala, Ouganda",
 "Lagos, Nigeria": "Lagos, Nigéria",
 "About me": "À propos de moi",
 "Projects": "Projets",
 "What's New": "Nouveautés",
 "I can help with": "Je peux aider sur",
 "Connect with Gentil": "Entrer en contact avec Gentil",
 "Add Project": "Ajouter un projet",
 "Project Title": "Titre du projet",
 "Description": "Description",
 "Link (optional)": "Lien (facultatif)",
 "Image (optional)": "Image (facultative)",
 "Cancel": "Annuler",
 "No projects listed yet. Click \"Add Project\" to create one.": "Aucun projet pour le moment. Cliquez sur « Ajouter un projet » pour en créer un.",
 "New Update": "Nouvelle publication",
 "Share an update": "Partager une actualité",
 "Post Update": "Publier",
 "No recent updates yet. Check": "Aucune nouveauté pour le moment. Consultez",
 "for the latest from Zoward.": "pour les dernières nouvelles de Zoward.",
 "Account": "Compte",
 "Display Name": "Nom affiché",
 "About Me Content": "Contenu « À propos de moi »",
 "This is what appears on the \"About me\" tab of your profile.": "Voici ce qui s’affiche dans l’onglet « À propos de moi » de votre profil.",
 "Bio": "Biographie",
 "Add Item": "Ajouter un élément",
 "Preferences": "Préférences",
 "Email notifications": "Notifications par e-mail",
 "Get notified about connection requests and updates.": "Soyez averti des demandes de mise en relation et des nouveautés.",
 "Public profile": "Profil public",
 "Allow other ecosystem members to view your profile.": "Autoriser les autres membres de l’écosystème à consulter votre profil.",
 "Show email publicly": "Afficher l’e-mail publiquement",
 "Display your email address on your public profile.": "Afficher votre adresse e-mail sur votre profil public.",
 "Save Changes": "Enregistrer les modifications",
 "Changes saved.": "Modifications enregistrées.",
 "Cross-sector impact recognition": "Reconnaissance intersectorielle de l’impact",
 "Strategic direction & positioning": "Direction stratégique et positionnement",
 "Strategic Positioning & Partnerships": "Positionnement stratégique et partenariats",
 "Ecosystem Development": "Développement de l’écosystème",
 "Institutional & Government Relations": "Relations institutionnelles et gouvernementales",
 "View project →": "Voir le projet →",
 "Please enter a project title.": "Veuillez saisir un titre de projet.",
 "Please write something to post.": "Veuillez écrire un texte à publier.",
 "Partner with Zoward": "Devenir partenaire de Zoward",
 "Zoward connects recognized impact with the corporates, institutions, government bodies, and investors positioned to support, scale, finance, and partner with it.": "Zoward met l’impact reconnu en relation avec les entreprises, institutions, organismes publics et investisseurs en mesure de le soutenir, de le développer, de le financer et de s’y associer.",
 "Who partners with Zoward": "Qui s’associe à Zoward",
 "Partners join the Zoward ecosystem as Strategic Connectors: the people and institutions who can support, scale, finance, partner with, or benefit from the impact Zoward recognizes.": "Les partenaires rejoignent l’écosystème Zoward en tant que connecteurs stratégiques : les personnes et institutions qui peuvent soutenir, développer ou financer l’impact reconnu par Zoward, s’y associer ou en bénéficier.",
 "Capital allocators looking for credible, demonstrated impact to back.": "Des investisseurs en quête d’un impact crédible et démontré à soutenir.",
 "Businesses connecting with recognized impact creators and the wider ecosystem.": "Des entreprises qui se relient aux créateurs d’impact reconnus et à l’écosystème au sens large.",
 "Institutions engaging with proven programs and initiatives across sectors.": "Des institutions qui s’engagent aux côtés de programmes et d’initiatives éprouvés, tous secteurs confondus.",
 "Policymakers and public-sector bodies working with demonstrated impact.": "Des décideurs publics et des organismes du secteur public qui travaillent avec un impact démontré.",
 "Organizations seeking collaboration, knowledge exchange, and shared programs.": "Des organisations en quête de collaboration, d’échange de connaissances et de programmes communs.",
 "Strategic Partners": "Partenaires stratégiques",
 "Partners aligned with Zoward's standard of excellence proven by impact.": "Des partenaires qui partagent la norme d’excellence de Zoward, prouvée par l’impact.",
 "Ways to partner": "Façons de s’associer",
 "How partnerships work with Zoward": "Comment fonctionnent les partenariats avec Zoward",
 "Partnerships are built around Zoward's recognition programs, strategic engagements, and ecosystem. These are the formats available.": "Les partenariats s’articulent autour des programmes de reconnaissance, des rencontres stratégiques et de l’écosystème de Zoward. Voici les formats disponibles.",
 "Support Zoward's platform and programs as a corporate sponsor.": "Soutenez la plateforme et les programmes de Zoward en tant que sponsor d’entreprise.",
 "Recognition Program Partnerships": "Partenariats de programmes de reconnaissance",
 "Partner on the recognition programs that identify and honor impact.": "Associez-vous aux programmes de reconnaissance qui repèrent et honorent l’impact.",
 "Category & Program Naming Rights": "Droits de dénomination de catégories et de programmes",
 "Be associated with a recognition category or program by name.": "Associez votre nom à une catégorie ou à un programme de reconnaissance.",
 "Strategic Institutional Partnerships": "Partenariats institutionnels stratégiques",
 "Collaborate at an institutional level on shared goals.": "Collaborez au niveau institutionnel autour d’objectifs communs.",
 "Take part in Zoward's Conferences and Summits as a sponsor.": "Participez aux conférences et aux sommets de Zoward en tant que sponsor.",
 "Amplify recognized impact through media collaboration.": "Amplifiez l’impact reconnu grâce à une collaboration avec les médias.",
 "Brand Activation Opportunities": "Opportunités d’activation de marque",
 "Engage the ecosystem directly through activations around Zoward programs.": "Engagez directement l’écosystème par des activations autour des programmes de Zoward.",
 "Sponsored Impact Initiatives": "Initiatives d’impact parrainées",
 "Fund and back initiatives that create measurable impact.": "Financez et soutenez des initiatives qui créent un impact mesurable.",
 "Join programs built for cross-sector collaboration and knowledge exchange.": "Rejoignez des programmes conçus pour la collaboration intersectorielle et l’échange de connaissances.",
 "What partners connect to": "Ce à quoi les partenaires se relient",
 "A credible entry point to proven impact": "Une porte d’entrée crédible vers un impact éprouvé",
 "Recognition creates a credible entry point into a wider network of people, institutions, capital, and opportunities. Partnering with Zoward puts you at that entry point.": "La reconnaissance ouvre une porte d’entrée crédible vers un vaste réseau de personnes, d’institutions, de capitaux et d’opportunités. S’associer à Zoward vous place à cette porte d’entrée.",
 "Credible discovery": "Une découverte crédible",
 "Find people, organizations, and institutions whose impact has been recognized against evidence, not visibility alone.": "Repérez des personnes, organisations et institutions dont l’impact a été reconnu sur la base de preuves, et non de la seule visibilité.",
 "Presence across programs": "Une présence dans tous les programmes",
 "Take part in Zoward's Conferences, Award Ceremonies, and Summits where recognized impact is brought together.": "Participez aux conférences, cérémonies de remise des prix et sommets de Zoward, où l’impact reconnu se retrouve.",
 "A cross-sector network": "Un réseau intersectoriel",
 "Build relationships with Impact Creators and fellow Strategic Connectors across industries.": "Tissez des liens avec les créateurs d’impact et les autres connecteurs stratégiques, dans tous les secteurs.",
 "Start a partnership": "Lancer un partenariat",
 "Join as a Strategic Connector": "Rejoindre en tant que connecteur stratégique",
 "Company Overview": "Présentation de l’entreprise",
 "Why Zoward exists": "Pourquoi Zoward existe",
 "Core Focus Area": "Domaine d’action principal",
 "Impact Recognition, Credibility & Visibility, Strategic Connection, Ecosystem Development": "Reconnaissance de l’impact, crédibilité et visibilité, mise en relation stratégique, développement de l’écosystème",
 "Platform Program": "Programme de la plateforme",
 "Recognition to Greater Impact": "De la reconnaissance à l’impact accru",
 "Impact Creators & Strategic Connectors": "Créateurs d’impact et connecteurs stratégiques",
 "Recognition is the bridge": "La reconnaissance est le pont",
 "Our positioning": "Notre positionnement",
 "Ways to partner with Zoward": "Façons de s’associer à Zoward",
 "Impact stories & announcements": "Histoires d’impact et annonces",
 "Leadership team": "Équipe dirigeante",
 "How Zoward evaluates impact": "Comment Zoward évalue l’impact",
 "Core Brand Principle (Guidelines)": "Principe fondateur de la marque (lignes directrices)",
 "The five evaluation questions": "Les cinq questions d’évaluation",
 "Guidelines: where your work fits": "Lignes directrices : où se situe votre travail",
 "Guidelines: what counts as evidence": "Lignes directrices : ce qui compte comme preuve",
 "Guidelines: submit, review, shortlist, recognition": "Lignes directrices : soumission, examen, présélection, reconnaissance",
 "Registration form": "Formulaire d’inscription",
 "Team Member": "Membre de l’équipe",
 "Search Zoward…": "Rechercher sur Zoward…",
 "Search": "Rechercher",
 "Previous": "Précédent",
 "Previous page": "Page précédente",
 "Next page": "Page suivante",
 "Jane": "Marie",
 "Doe": "Dupont",
 "jane@company.com": "marie@entreprise.com",
 "Acme Innovations Ltd.": "Acme Innovations SARL",
 "Uganda": "Ouganda",
 "Search the ecosystem…": "Rechercher dans l’écosystème…",
 "Back to Community": "Retour à la communauté",
 "Verified": "Vérifié",
 "e.g., Impact Nominations Platform": "p. ex. Plateforme de candidatures Impact",
 "What is this project about?": "De quoi parle ce projet ?",
 "What's new?": "Quoi de neuf ?",
 "Home": "Accueil",
 "About ZOWARD": "À propos de ZOWARD",
 "Vision & Mission": "Vision et mission",
 "What We Do": "Ce que nous faisons",
 "Recognition Overview": "Vue d’ensemble de la reconnaissance",
 "Recognition Categories": "Catégories de reconnaissance",
 "Evaluation Criteria & Process": "Critères d’évaluation et processus",
 "Nominate / Apply": "Candidater",
 "Award Recipients": "Lauréats",
 "Conferences & Summits": "Conférences et sommets",
 "Award Ceremonies": "Cérémonies de remise des prix",
 "Other Programs": "Autres programmes",
 "Ecosystem": "Écosystème",
 "Innovators": "Innovateurs",
 "Partnership Opportunities": "Opportunités de partenariat",
 "Zoward: Cross-Sector Impact Recognition Platform": "Zoward : plateforme intersectorielle de reconnaissance de l’impact",
 "Cross-Sector Impact Recognition Platform": "Plateforme intersectorielle de reconnaissance de l’impact",
 "Get Involved": "S’impliquer",
 "Become a Sponsor": "Devenir sponsor",
 "Become a Partner": "Devenir partenaire",
 "Our Partners": "Nos partenaires",
 "Neither dimension counts on its own. Zoward recognizes demonstrated achievements that combine the two: innovation that has produced measurable economic or community value, rather than novelty on its own.": "Aucune dimension ne compte \u00e0 elle seule. Zoward reconna\u00eet les r\u00e9alisations d\u00e9montr\u00e9es qui associent les deux : une innovation qui a produit une valeur \u00e9conomique ou communautaire mesurable, et non la seule nouveaut\u00e9.",
 "Skip to content": "Aller au contenu",
 "Motivation letter (PDF)": "Lettre de motivation (PDF)",
 "Motivation letter": "Lettre de motivation",
 "Not attached": "Non jointe",
 "The organizations working with Zoward to make demonstrated impact visible, credible, and connected.": "Les organisations qui travaillent avec Zoward pour rendre l’impact démontré visible, crédible et connecté.",
 "Ecosystem · Our Partners": "Écosystème · Nos partenaires",
 "Partner organizations will be listed here as they join.": "Les organisations partenaires seront listées ici à mesure qu’elles nous rejoignent.",
 "Work with Zoward": "Travailler avec Zoward",
 "Follow Us": "Suivez-nous",
 "Privacy Policy": "Politique de confidentialité",
 "Terms of Use": "Conditions d’utilisation",
 "Zoward is a cross-sector impact recognition platform that identifies, recognizes, and connects innovators, institutions, and investors demonstrating meaningful impact through innovation and measurable achievements.": "Zoward est une plateforme intersectorielle de reconnaissance de l’impact qui repère, reconnaît et met en relation les innovateurs, les institutions et les investisseurs dont l’impact est significatif, grâce à l’innovation et à des réalisations mesurables.",
 "Zoward is a cross-sector impact recognition platform designed to identify, recognize, and connect innovators, institutions, and investors demonstrating meaningful economic, business, technological, and community impact through innovation and measurable achievements.": "Zoward est une plateforme intersectorielle de reconnaissance de l’impact, conçue pour repérer, reconnaître et mettre en relation les innovateurs, les institutions et les investisseurs qui démontrent un impact économique, entrepreneurial, technologique et communautaire significatif, grâce à l’innovation et à des réalisations mesurables.",
 "Built on the belief that excellence should be demonstrated through meaningful outcomes, Zoward provides structured recognition and strategic engagement opportunities that make significant achievements more visible, credible, and discoverable.": "Fondée sur la conviction que l’excellence doit se démontrer par des résultats concrets, Zoward propose une reconnaissance structurée et des occasions de rencontre stratégiques, qui rendent les réalisations importantes plus visibles, plus crédibles et plus faciles à repérer.",
 "To become a leading global platform for identifying, recognizing, amplifying, and connecting meaningful impact across industries.": "Devenir une plateforme mondiale de référence pour repérer, reconnaître, amplifier et mettre en relation l’impact significatif dans tous les secteurs.",
 "To identify and recognize innovators, institutions, and investors demonstrating meaningful impact through innovation and measurable achievements, while facilitating strategic connections that advance their contributions.": "Repérer et reconnaître les innovateurs, les institutions et les investisseurs qui démontrent un impact significatif par l’innovation et des réalisations mesurables, tout en facilitant les mises en relation stratégiques qui font avancer leurs contributions.",
 "Across industries, significant innovation, excellence, and impact exist, but they are often under-recognized, insufficiently visible, and disconnected from opportunities. Innovators developing practical solutions, institutions delivering valuable products and services, and investors supporting meaningful ventures may have significant achievements, yet their contributions are not always visible or understood beyond their immediate sectors and networks.": "Dans tous les secteurs, l’innovation, l’excellence et l’impact existent bel et bien, mais ils sont souvent peu reconnus, insuffisamment visibles et déconnectés des opportunités. Des innovateurs qui développent des solutions pratiques, des institutions qui offrent des produits et services utiles et des investisseurs qui soutiennent des projets porteurs peuvent avoir des réalisations notables, sans que leur contribution soit toujours visible ou comprise au-delà de leur secteur et de leur réseau immédiats.",
 "At the same time, investors, businesses, institutions, and other strategic stakeholders may be looking for credible innovations, established institutions, and opportunities to support, invest in, or collaborate with.": "Dans le même temps, des investisseurs, des entreprises, des institutions et d’autres parties prenantes stratégiques cherchent peut-être des innovations crédibles, des institutions solides et des occasions à soutenir, à financer ou à mener ensemble.",
 "The challenge is therefore not simply a lack of recognition, but the limited connection between demonstrated impact and the people, capital, institutions, and opportunities that can advance it.": "Le défi n’est donc pas seulement un manque de reconnaissance, mais le faible lien entre l’impact démontré et les personnes, les capitaux, les institutions et les opportunités qui peuvent le faire progresser.",
 "Zoward addresses this gap by identifying meaningful innovation and impact, recognizing demonstrated excellence, and creating pathways for recognized impact creators to connect with relevant stakeholders and opportunities.": "Zoward comble cet écart en repérant l’innovation et l’impact significatifs, en reconnaissant l’excellence démontrée et en ouvrant aux créateurs d’impact reconnus des voies vers les parties prenantes et les opportunités pertinentes.",
 "Three dimensions, one platform": "Trois dimensions, une seule plateforme",
 "Identifying and recognizing meaningful impact. Zoward identifies and recognizes innovators, institutions, and investors demonstrating meaningful achievements and measurable impact.": "Identifier et reconnaître l’impact significatif. Zoward repère et reconnaît les innovateurs, les institutions et les investisseurs qui démontrent des réalisations significatives et un impact mesurable.",
 "Visibility & Discovery": "Visibilité et découverte",
 "Making innovators, institutions, achievements, and initiatives visible. Recognition and exposure help establish the credibility of demonstrated achievements and make meaningful work more discoverable.": "Rendre visibles les innovateurs, les institutions, les réalisations et les initiatives. La reconnaissance et l’exposition contribuent à établir la crédibilité des réalisations démontrées et rendent le travail significatif plus facile à repérer.",
 "Strategic Connections": "Mises en relation stratégiques",
 "Creating opportunities for collaboration among innovators, institutions, and investors, and encouraging cross-sector relationships that support partnerships, investment, and knowledge exchange.": "Créer des occasions de collaboration entre innovateurs, institutions et investisseurs, et encourager des relations intersectorielles qui favorisent les partenariats, l’investissement et l’échange de connaissances.",
 "Zoward believes excellence should be demonstrated through meaningful outcomes rather than popularity, status, or activity alone. Recognition must therefore be grounded in actual achievements, their significance, and the value they create.": "Zoward considère que l’excellence doit se démontrer par des résultats concrets, plutôt que par la popularité, le statut ou la seule activité. La reconnaissance doit donc reposer sur des réalisations avérées, leur portée et la valeur qu’elles créent.",
 "Zoward's assessment framework considers:": "Le cadre d’évaluation de Zoward prend en compte :",
 "Innovation and demonstrated excellence": "Innovation et excellence démontrée",
 "Economic value and contribution": "Valeur et contribution économiques",
 "Practical application and measurable results": "Application pratique et résultats mesurables",
 "Sustainability and potential for continued growth": "Pérennité et potentiel de croissance continue",
 "Contribution to industry or ecosystem development": "Contribution au développement du secteur ou de l’écosystème",
 "Evidence supporting claimed achievements": "Preuves à l’appui des réalisations déclarées",
 "Zoward aims to establish structured assessment criteria, transparent evaluation processes, and appropriate verification mechanisms to safeguard the credibility, fairness, and integrity of its recognition programs.": "Zoward vise à établir des critères d’évaluation structurés, des processus d’évaluation transparents et des mécanismes de vérification appropriés, afin de préserver la crédibilité, l’équité et l’intégrité de ses programmes de reconnaissance.",
 "Innovation & Impact Philosophy": "Philosophie de l’innovation et de l’impact",
 "Innovation is more than technology": "L’innovation ne se limite pas à la technologie",
 "Zoward recognizes innovation across sectors, industries, and fields of activity. Innovation is not limited to technology. It encompasses developed products, implemented services, improved business models, applied processes, and practical solutions that address existing challenges, create new opportunities, or generate meaningful economic and community value.": "Zoward reconnaît l’innovation dans tous les secteurs, toutes les industries et tous les domaines d’activité. L’innovation ne se limite pas à la technologie. Elle recouvre les produits développés, les services mis en œuvre, les modèles économiques améliorés, les processus appliqués et les solutions pratiques qui répondent à des défis existants, créent de nouvelles opportunités ou génèrent une valeur économique et communautaire réelle.",
 "Innovation": "Innovation",
 "The development, introduction, or improvement of products, services, processes, business models, technologies, or solutions that address challenges, improve existing systems, or create new opportunities.": "Le développement, l’introduction ou l’amélioration de produits, de services, de processus, de modèles économiques, de technologies ou de solutions qui répondent à des défis, améliorent des systèmes existants ou créent de nouvelles opportunités.",
 "Economic & Community Value": "Valeur économique et communautaire",
 "The ability of an innovation or achievement to generate revenue, create employment, develop markets, improve productivity, attract investment, address community challenges, or create sustainable opportunities.": "La capacité d’une innovation ou d’une réalisation à générer des revenus, à créer des emplois, à développer des marchés, à améliorer la productivité, à attirer des investissements, à répondre à des enjeux communautaires ou à créer des opportunités durables.",
 "These dimensions help Zoward recognize innovation based on its practical application, demonstrated results, and contribution rather than novelty alone.": "Ces dimensions permettent à Zoward de reconnaître l’innovation selon son application pratique, ses résultats démontrés et sa contribution, et non selon sa seule nouveauté.",
 "Core Recognition Areas": "Domaines de reconnaissance principaux",
 "Innovation & Business Impact": "Impact en innovation et en entreprise",
 "Recognizing innovators and institutions whose developed products, implemented services, technological advancements, and business solutions demonstrate meaningful innovation and create economic or community value.": "Reconnaître les innovateurs et les institutions dont les produits développés, les services mis en œuvre, les avancées technologiques et les solutions d’affaires démontrent une innovation significative et créent de la valeur économique ou communautaire.",
 "Economic & Industry Impact": "Impact économique et sectoriel",
 "Recognizing innovators and institutions contributing to economic growth, employment generation, market development, productivity, and industry advancement.": "Reconnaître les innovateurs et les institutions qui contribuent à la croissance économique, à la création d’emplois, au développement des marchés, à la productivité et à l’avancée de leur secteur.",
 "Organizational & Institutional Impact": "Impact organisationnel et institutionnel",
 "Recognizing institutions whose operations, programs, initiatives, and institutional contributions generate meaningful economic, technological, or community outcomes.": "Reconnaître les institutions dont les activités, les programmes, les initiatives et les contributions institutionnelles produisent des résultats économiques, technologiques ou communautaires significatifs.",
 "Investment & Capital Impact": "Impact en investissement et en capital",
 "Recognizing investors whose investment decisions and capital allocation contribute to innovation, institutional growth, economic development, and meaningful community impact.": "Reconnaître les investisseurs dont les décisions d’investissement et l’allocation de capital contribuent à l’innovation, à la croissance des institutions, au développement économique et à un impact communautaire significatif.",
 "Zoward uses structured engagements to bring together impact creators, industry stakeholders, and strategic partners.": "Zoward s’appuie sur des rencontres structurées pour réunir les créateurs d’impact, les acteurs des secteurs et les partenaires stratégiques.",
 "Conferences are knowledge-sharing platforms featuring business presentations, innovation showcases, exhibitions, and discussions focused on entrepreneurship, economic development, industry advancement, and ecosystem growth.": "Les conférences sont des plateformes de partage de connaissances : présentations d’entreprises, vitrines d’innovation, expositions et discussions sur l’entrepreneuriat, le développement économique, l’avancée des secteurs et la croissance de l’écosystème.",
 "Summits are high-level gatherings bringing together executives, business leaders, institutional representatives, investors, innovators, and strategic stakeholders to explore major economic, technological, business, and ecosystem opportunities.": "Les sommets sont des rencontres de haut niveau qui réunissent dirigeants, chefs d’entreprise, représentants institutionnels, investisseurs, innovateurs et parties prenantes stratégiques, pour explorer les grandes opportunités économiques, technologiques, entrepreneuriales et d’écosystème.",
 "Flagship recognition events celebrating innovators, institutions, and investors demonstrating meaningful innovation, excellence, and measurable impact.": "Des événements phares de reconnaissance qui célèbrent les innovateurs, les institutions et les investisseurs dont l’innovation, l’excellence et l’impact mesurable sont significatifs.",
 "Ecosystem and collaboration programs, sponsored impact initiatives, and exhibition and participation opportunities that support cross-sector relationships, collaboration, investment, partnerships, and knowledge exchange.": "Des programmes d’écosystème et de collaboration, des initiatives d’impact parrainées, ainsi que des occasions d’exposition et de participation, qui favorisent les relations intersectorielles, la collaboration, l’investissement, les partenariats et l’échange de connaissances.",
 "Three constituencies, one network": "Trois composantes, un seul réseau",
 "Zoward brings together three principal constituencies. The objective is to connect those creating impact with those who can support, finance, scale, partner with, or create opportunities for their work.": "Zoward réunit trois composantes principales. L’objectif est de mettre ceux qui créent de l’impact en relation avec ceux qui peuvent soutenir, financer et développer leur travail, s’y associer ou lui ouvrir des opportunités.",
 "Individuals introducing or implementing innovations that create meaningful economic or community value.": "Des personnes qui introduisent ou mettent en œuvre des innovations créant une valeur économique ou communautaire significative.",
 "Researchers": "Chercheurs",
 "Other individuals demonstrating meaningful innovation and achievement": "Autres personnes qui démontrent une innovation et des réalisations significatives",
 "Established entities whose products, services, or initiatives demonstrate meaningful impact.": "Des entités établies dont les produits, les services ou les initiatives démontrent un impact significatif.",
 "Companies": "Sociétés",
 "Startups": "Startups",
 "Government institutions": "Institutions gouvernementales",
 "Other public and private organizations": "Autres organisations publiques et privées",
 "Individuals and entities providing capital to support businesses, innovation, and economic development.": "Des personnes et des entités qui apportent des capitaux pour soutenir les entreprises, l’innovation et le développement économique.",
 "Individual investors": "Investisseurs individuels",
 "Investing entities": "Entités investisseuses",
 "Zoward is not simply an awards company or events business. Its differentiation lies in connecting credible impact recognition with strategic opportunity. Rather than treating recognition as an isolated achievement, Zoward seeks to make it an entry point into a wider ecosystem of visibility, discovery, relationships, investment, partnerships, and collaboration.": "Zoward n’est pas seulement une société de prix ou une entreprise événementielle. Sa différence tient à sa capacité à relier une reconnaissance crédible de l’impact à des opportunités stratégiques. Plutôt que de traiter la reconnaissance comme une réussite isolée, Zoward cherche à en faire une porte d’entrée vers un écosystème plus large de visibilité, de découverte, de relations, d’investissement, de partenariats et de collaboration.",
 "Long-Term Ambition": "Ambition à long terme",
 "A trusted impact credibility ecosystem": "Un écosystème de confiance pour la crédibilité de l’impact",
 "Zoward's long-term ambition is to evolve into a trusted impact credibility and intelligence ecosystem where meaningful achievements can be identified, recognized, understood, discovered, and connected to relevant people, institutions, capital, and opportunities.": "L’ambition à long terme de Zoward est de devenir un écosystème de confiance, de crédibilité et d’intelligence de l’impact, où les réalisations significatives peuvent être repérées, reconnues, comprises, découvertes et mises en relation avec les personnes, les institutions, les capitaux et les opportunités pertinents.",
 "Ultimately, Zoward seeks to make it easier to establish:": "À terme, Zoward cherche à faciliter la réponse à ces questions :",
 "Who is creating meaningful impact?": "Qui crée un impact significatif ?",
 "What are they innovating or achieving?": "Qu’innovent-ils ou que réalisent-ils ?",
 "What economic and community value are they creating?": "Quelle valeur économique et communautaire créent-ils ?",
 "What evidence demonstrates their impact?": "Quelles preuves démontrent leur impact ?",
 "Who can support it?": "Qui peut le soutenir ?",
 "What opportunities can emerge when the right people, capital, institutions, and innovations are connected?": "Quelles opportunités peuvent naître lorsque les bonnes personnes, les bons capitaux, les bonnes institutions et les bonnes innovations sont réunis ?",
 "Where Impact Becomes Credible and Visible.": "Là où l’impact devient crédible et visible.",
 "Zoward works with corporate sponsors, government partners, and institutional stakeholders to expand recognition, visibility, and impact across industries.": "Zoward travaille avec des sponsors d’entreprise, des partenaires gouvernementaux et des acteurs institutionnels pour étendre la reconnaissance, la visibilité et l’impact dans tous les secteurs.",
 "Explore Partnership Opportunities": "Découvrir les opportunités de partenariat",
 "How Zoward evaluates impact, which recognition areas apply, and how a nomination moves forward.": "Comment Zoward évalue l’impact, quels domaines de reconnaissance s’appliquent et comment avance une candidature.",
 "Zoward believes excellence should be demonstrated through meaningful outcomes rather than popularity, status, or activity alone. Recognition must therefore be grounded in actual achievements, their significance, and the value they create. Every nomination, in every recognition area, is assessed against the same framework.": "Zoward considère que l’excellence doit se démontrer par des résultats concrets, plutôt que par la popularité, le statut ou la seule activité. La reconnaissance doit donc reposer sur des réalisations avérées, leur portée et la valeur qu’elles créent. Chaque candidature, dans chaque domaine de reconnaissance, est évaluée selon le même cadre.",
 "Eligibility by Recognition Area": "Admissibilité par domaine de reconnaissance",
 "Nominations are reviewed within one of Zoward's four core recognition areas. Choose the one that best matches the impact being demonstrated.": "Les candidatures sont examinées dans l’un des quatre domaines de reconnaissance principaux de Zoward. Choisissez celui qui correspond le mieux à l’impact démontré.",
 "Zoward's recognition approach is founded on demonstrated achievement, meaningful outcomes, and supporting evidence. Evidence supporting claimed achievements is one of the core considerations in every assessment. Zoward aims to establish structured assessment criteria, transparent evaluation processes, and appropriate verification mechanisms to safeguard the credibility, fairness, and integrity of its recognition programs.": "L’approche de reconnaissance de Zoward repose sur les réalisations démontrées, les résultats concrets et les preuves à l’appui. Les preuves qui étayent les réalisations déclarées font partie des critères essentiels de chaque évaluation. Zoward vise à établir des critères d’évaluation structurés, des processus d’évaluation transparents et des mécanismes de vérification appropriés, afin de préserver la crédibilité, l’équité et l’intégrité de ses programmes de reconnaissance.",
 "Nominate yourself, your organization, or another individual or institution within the relevant recognition area.": "Présentez votre candidature, celle de votre organisation ou celle d’une autre personne ou institution, dans le domaine de reconnaissance concerné.",
 "Zoward's recognition team reviews submissions on a rolling basis against the assessment framework.": "L’équipe de reconnaissance de Zoward examine les dossiers au fil de l’eau, à la lumière du cadre d’évaluation.",
 "Recognized impact creators gain visibility, credibility, and access to Zoward's ecosystem of innovators, institutions, and investors.": "Les créateurs d’impact reconnus gagnent en visibilité et en crédibilité, et accèdent à l’écosystème de Zoward : innovateurs, institutions et investisseurs.",
 "A few details to get you into the network of innovators, institutions, and investors.": "Quelques informations pour vous intégrer au réseau des innovateurs, des institutions et des investisseurs.",
 "Area & Role": "Domaine et rôle",
 "Recognition Area & Ecosystem Role": "Domaine de reconnaissance et rôle dans l’écosystème",
 "Products, services, and business solutions creating value.": "Produits, services et solutions d’affaires qui créent de la valeur.",
 "Growth, employment, markets, and industry advancement.": "Croissance, emploi, marchés et avancée des secteurs.",
 "Institutional programs and initiatives with meaningful outcomes.": "Programmes et initiatives institutionnels aux résultats significatifs.",
 "Capital allocation that drives innovation and development.": "Allocation de capital qui stimule l’innovation et le développement.",
 "I am joining as": "Je rejoins l’écosystème en tant que",
 "Innovator": "Innovateur",
 "Institution": "Institution",
 "Investor": "Investisseur",
 "Recognition Area": "Domaine de reconnaissance",
 "Zoward connects innovators, institutions, and investors, and creates opportunities for those who can support, finance, scale, or partner with recognized impact.": "Zoward met en relation les innovateurs, les institutions et les investisseurs, et crée des opportunités pour ceux qui peuvent soutenir, financer, développer ou rejoindre l’impact reconnu.",
 "The ecosystem Zoward connects": "L’écosystème que Zoward relie",
 "Innovators, institutions, and investors": "Innovateurs, institutions et investisseurs",
 "The objective is to connect those creating impact with those who can support, finance, scale, partner with, or create opportunities for their work.": "L’objectif est de mettre ceux qui créent de l’impact en relation avec ceux qui peuvent soutenir, financer et développer leur travail, s’y associer ou lui ouvrir des opportunités.",
 "Recognition Programs": "Programmes de reconnaissance",
 "Sponsored Recognition Initiatives": "Initiatives de reconnaissance parrainées",
 "Back recognition initiatives that highlight meaningful impact.": "Soutenez des initiatives de reconnaissance qui mettent en lumière un impact significatif.",
 "Strategic Engagements": "Rencontres stratégiques",
 "Exhibition & Participation Opportunities": "Expositions et occasions de participation",
 "Take part in Zoward's programs through exhibitions and participation.": "Prenez part aux programmes de Zoward par des expositions et une participation active.",
 "Strategic Partnerships & Ecosystem": "Partenariats stratégiques et écosystème",
 "Institutional Partnerships": "Partenariats institutionnels",
 "Take part in Zoward's Conferences, Summits, and Award Ceremonies where recognized impact is brought together.": "Participez aux conférences, aux sommets et aux cérémonies de remise des prix de Zoward, où l’impact reconnu se retrouve.",
 "Build relationships with innovators, institutions, and investors across industries.": "Tissez des liens avec les innovateurs, les institutions et les investisseurs, dans tous les secteurs.",
 "Innovators, institutions, and investors recognized for meaningful impact.": "Innovateurs, institutions et investisseurs reconnus pour leur impact significatif.",
 "Coming soon": "Bientôt disponible",
 "Recipients will be listed here": "Les lauréats seront présentés ici",
 "Recognized innovators, institutions, and investors will be featured here following Zoward's Award Ceremonies, together with the impact they have demonstrated.": "Les innovateurs, institutions et investisseurs reconnus seront présentés ici à l’issue des cérémonies de remise des prix de Zoward, avec l’impact qu’ils ont démontré.",
 "Sets the vision, strategic direction, and global positioning of Zoward as a whole.": "Définit la vision, l’orientation stratégique et le positionnement mondial de Zoward dans son ensemble.",
 "Gentil sets the vision, strategic direction, and global positioning of Zoward as a whole. Focused on building a credible, cross-sector recognition standard that connects innovators, institutions, and investors with the people, capital, and opportunities positioned to help impact grow.": "Gentil définit la vision, l’orientation stratégique et le positionnement mondial de Zoward. Il s’attache à bâtir une norme de reconnaissance crédible et intersectorielle, qui met les innovateurs, les institutions et les investisseurs en relation avec les personnes, les capitaux et les opportunités capables de faire grandir l’impact.",
 "Zoward opens nominations for 2026": "Zoward ouvre les candidatures 2026",
 "Applications open across all four recognition areas ahead of this year's Award Ceremony.": "Les candidatures sont ouvertes dans les quatre domaines de reconnaissance avant la cérémonie de remise des prix de cette année.",
 "Zoward has officially opened nominations for its 2026 recognition cycle. Innovators, institutions, and investors across the four core recognition areas, Innovation & Business Impact, Economic & Industry Impact, Organizational & Institutional Impact, and Investment & Capital Impact, are invited to submit their work for review.": "Zoward a officiellement ouvert les candidatures de son cycle de reconnaissance 2026. Les innovateurs, les institutions et les investisseurs des quatre domaines de reconnaissance principaux (impact en innovation et en entreprise, impact économique et sectoriel, impact organisationnel et institutionnel, impact en investissement et en capital) sont invités à soumettre leur travail à l’examen.",
 "The nomination window stays open ahead of this year's Award Ceremony, where recognized impact creators will be formally honored on the Zoward stage. Submissions are assessed against Zoward's core principle that excellence is demonstrated through meaningful outcomes, with evidence supporting claimed achievements.": "La période de candidature reste ouverte jusqu’à la cérémonie de remise des prix de cette année, où les créateurs d’impact reconnus seront officiellement honorés sur la scène de Zoward. Les dossiers sont évalués selon le principe fondateur de Zoward : l’excellence se démontre par des résultats concrets, étayés par des preuves.",
 "Inside Organizational & Institutional Impact": "Au cœur de l’impact organisationnel et institutionnel",
 "Organizational & Institutional Impact is one of Zoward's four core recognition areas, built to recognize institutions whose operations, programs, initiatives, and institutional contributions generate meaningful economic, technological, or community outcomes.": "L’impact organisationnel et institutionnel est l’un des quatre domaines de reconnaissance principaux de Zoward. Il reconnaît les institutions dont les activités, les programmes, les initiatives et les contributions institutionnelles produisent des résultats économiques, technologiques ou communautaires significatifs.",
 "Unlike individual recognition tracks, this area looks at systemic outcomes: how an institution's operations, programs, and initiatives translate into economic, technological, or community impact. Assessors look past visibility and activity, asking instead what the results are and what evidence supports them.": "Contrairement aux parcours de reconnaissance individuels, ce domaine s’intéresse aux résultats systémiques : comment les activités, les programmes et les initiatives d’une institution se traduisent en impact économique, technologique ou communautaire. Les évaluateurs regardent au-delà de la visibilité et de l’activité, et demandent quels sont les résultats et quelles preuves les soutiennent.",
 "Institutions recognized in this area become visible and discoverable to Zoward's wider ecosystem of innovators, institutions, and investors, opening pathways to collaboration, partnership, and investment.": "Les institutions reconnues dans ce domaine deviennent visibles et faciles à repérer pour l’écosystème plus large de Zoward, innovateurs, institutions et investisseurs, ce qui ouvre la voie à la collaboration, au partenariat et à l’investissement.",
 "These partnerships form part of Zoward's wider ecosystem of innovators, institutions, and investors, and are aimed at making recognized impact more discoverable to the people and institutions positioned to support it.": "Ces partenariats s’inscrivent dans l’écosystème plus large de Zoward, innovateurs, institutions et investisseurs. Ils visent à rendre l’impact reconnu plus facile à repérer pour les personnes et les institutions en mesure de le soutenir.",
 "Where Zoward is headed": "Où va Zoward",
 "Recognition, Visibility & Discovery, Strategic Connections": "Reconnaissance, visibilité et découverte, mises en relation stratégiques",
 "Recognition Category": "Catégorie de reconnaissance",
 "Program": "Programme",
 "Innovators, Institutions and Investors": "Innovateurs, institutions et investisseurs",
 "Recognized impact": "Impact reconnu",
 "Advisory Board": "Conseil consultatif",
 "Guidance & Oversight": "Orientation et supervision",
 "Independent advisors who guide Zoward's standards, strategy, and institutional credibility.": "Des conseillers ind\u00e9pendants qui orientent les normes, la strat\u00e9gie et la cr\u00e9dibilit\u00e9 institutionnelle de Zoward.",
 "Work that already exists": "Le travail qui existe déjà",
 "Practical solutions": "Solutions concrètes",
 "Products and services": "Produits et services",
 "Meaningful ventures": "Projets porteurs",
 "Barely see each other": "Se voient à peine",
 "People searching for it": "Ceux qui le cherchent",
 "Businesses": "Entreprises",
 "Both sides are already out there. Neither can see the other.": "Les deux existent déjà. Aucun des deux ne voit l’autre.",
 "Proven work": "Travail avéré",
 "What it needs": "Ce qu’il lui faut",
 "No route": "Aucun lien",
 "Investment": "Investissement",
 "Partnership": "Partenariat",
 "Both sides already exist. The route between them does not.": "Les deux côtés existent déjà. Le lien entre eux, non.",
 "Investment, partnership, collaboration": "Investissement, partenariat, collaboration",
 "Innovation and economic and community value shown as two overlapping circles, with recognized impact where they meet": "L’innovation et la valeur économique et communautaire présentées comme deux cercles qui se recoupent, l’impact reconnu se situant à leur intersection",
 "A modern conference auditorium with tiered seating facing a stage and screen": "Un auditorium de conférence moderne avec des gradins face à une scène et un écran",
 "The Zoward Innovation and Impact Excellence Award, a crystal trophy with a blue facet": "Le prix d’excellence Zoward en innovation et impact, un trophée en cristal à facette bleue",
 "Professionals exchanging business cards at a networking event": "Des professionnels échangeant des cartes de visite lors d’un événement de réseautage",
 "Small figures climbing a rising arrow above wooden bars, a picture of measurable growth and impact": "Petites figurines gravissant une flèche ascendante au-dessus de blocs de bois, image d’une croissance et d’un impact mesurables"
};

  var MONTHS = { January: 'janvier', February: 'février', March: 'mars', April: 'avril', May: 'mai', June: 'juin',
                 July: 'juillet', August: 'août', September: 'septembre', October: 'octobre', November: 'novembre', December: 'décembre' };
  var MONTHS_SHORT = { Jan: 'janv.', Feb: 'févr.', Mar: 'mars', Apr: 'avr.', May: 'mai', Jun: 'juin',
                       Jul: 'juil.', Aug: 'août', Sep: 'sept.', Oct: 'oct.', Nov: 'nov.', Dec: 'déc.' };
  var FULL_DATE = /^(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2}), (\d{4})$/;
  var SHORT_DATE = /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2})$/;

  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1, CODE: 1 };
  var lang = 'en';
  var toggle = null;

  function dayText(n) { n = parseInt(n, 10); return n === 1 ? '1er' : String(n); }

  function lookup(core) {
    if (Object.prototype.hasOwnProperty.call(DICT, core)) { return DICT[core]; }
    var m;
    if ((m = /^(\d+) min read$/.exec(core))) { return m[1] + ' min de lecture'; }
    if ((m = FULL_DATE.exec(core))) { return dayText(m[2]) + ' ' + MONTHS[m[1]] + ' ' + m[3]; }
    if ((m = SHORT_DATE.exec(core))) { return dayText(m[2]) + ' ' + MONTHS_SHORT[m[1]]; }
    if ((m = /^Reference: (.+)$/.exec(core))) { return 'Référence' + NB + ': ' + m[1]; }
    if ((m = /^No results for "(.*)"$/.exec(core))) { return 'Aucun résultat pour «' + NB + m[1] + NB + '»'; }

    var parts, changed, out;
    if (core.indexOf(' · ') > -1) {
      parts = core.split(' · '); changed = false;
      out = parts.map(function (p) { var r = lookup(p); if (r !== p) { changed = true; } return r; });
      if (changed) { return out.join(' · '); }
    }
    if (core.indexOf(' — ') > -1) {
      parts = core.split(' — '); changed = false;
      out = parts.map(function (p) { var r = lookup(p); if (r !== p) { changed = true; } return r; });
      if (changed) { return out.join(' | '); }
    }
    return core;
  }

  // translate a string, keeping its leading and trailing whitespace
  function toFrench(str) {
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(str);
    var core = m[2].replace(/\s+/g, ' ');
    if (!core) { return str; }
    var out = lookup(core);
    return out === core ? str : m[1] + out + m[3];
  }

  function skipNode(node) {
    var p = node.parentNode;
    if (!p) { return true; }
    if (SKIP[p.nodeName]) { return true; }
    return !!(p.closest && p.closest('[data-no-i18n]'));
  }

  function applyText(node) {
    if (skipNode(node)) { return; }
    var cur = node.data;
    var z = node.__zi;
    if (!z || cur !== z.set) { z = node.__zi = { en: cur, set: cur }; }  // new or changed by another script
    var out = lang === 'fr' ? toFrench(z.en) : z.en;
    z.set = out;
    if (out !== cur) { node.data = out; }
  }

  function applyAttrs(el, only) {
    var store = el.__zia || (el.__zia = {});
    var list = only ? [only] : ATTRS;
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      var cur = el.getAttribute(a);
      if (cur === null) { continue; }
      var z = store[a];
      if (!z || cur !== z.set) { z = store[a] = { en: cur, set: cur }; }
      var out = lang === 'fr' ? toFrench(z.en) : z.en;
      z.set = out;
      if (out !== cur) { el.setAttribute(a, out); }
    }
  }

  function walk(root) {
    if (root.nodeType === 3) { applyText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9) { return; }
    var base = root.nodeType === 9 ? root.documentElement : root;
    var w = document.createTreeWalker(base, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) { applyText(n); }
    if (base.nodeType === 1) {
      applyAttrs(base);
      var els = base.querySelectorAll('[placeholder],[aria-label],[title],[alt]');
      for (var i = 0; i < els.length; i++) { applyAttrs(els[i]); }
    }
  }

  function setLang(next, save) {
    lang = next === 'fr' ? 'fr' : 'en';
    if (save) { try { localStorage.setItem(KEY, lang); } catch (e) { /* storage unavailable */ } }
    document.documentElement.setAttribute('lang', lang);
    if (toggle) { toggle.setAttribute('data-active', lang); }
    walk(document);
    try {
      document.dispatchEvent(new CustomEvent('zoward:lang', { detail: { lang: lang } }));
    } catch (e) { /* no CustomEvent support */ }
  }

  function injectStyle() {
    var s = document.createElement('style');
    s.textContent =
      '.lang-toggle{display:inline-flex;align-items:center;gap:2px;padding:3px;min-height:44px;box-sizing:border-box;border:1px solid var(--line);border-radius:20px;background:var(--surface);cursor:pointer;flex-shrink:0;font-family:var(--font-body);}' +
      '.lang-toggle span{padding:6px 11px;border-radius:16px;font-size:12px;font-weight:700;letter-spacing:.04em;color:var(--gray);transition:background .2s ease,color .2s ease;}' +
      '.lang-toggle:hover span{color:var(--navy);}' +
      '.lang-toggle[data-active="en"] span[data-lang="en"],.lang-toggle[data-active="fr"] span[data-lang="fr"]{background:var(--gold-light);color:var(--navy);}';
    document.head.appendChild(s);
  }

  function init() {
    injectStyle();
    toggle = document.getElementById('lang-toggle');
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* storage unavailable */ }

    if (toggle) {
      toggle.addEventListener('click', function () { setLang(lang === 'fr' ? 'en' : 'fr', true); });
    }
    setLang(saved === 'fr' ? 'fr' : 'en', false);

    // translate content that other scripts add or change later
    var observer = new MutationObserver(function (records) {
      records.forEach(function (r) {
        if (r.type === 'characterData') { applyText(r.target); }
        else if (r.type === 'attributes') { applyAttrs(r.target, r.attributeName); }
        else { for (var i = 0; i < r.addedNodes.length; i++) { walk(r.addedNodes[i]); } }
      });
    });
    observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  window.ZI18N = {
    lang: function () { return lang; },
    set: function (l) { setLang(l, true); },
    fr: function (s) { return toFrench(String(s)); },                    // always French
    t: function (s) { return lang === 'fr' ? toFrench(String(s)) : s; }  // follows the current language
  };

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
})();
