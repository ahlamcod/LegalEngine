// Enriched article data with GDPR mapping, control types, and cybercrime scenarios
// This data extends the basic article information with compliance and security context

export interface EnrichedArticleData {
  lawNumber: string;
  chapter: string;
  articleNumber: string;
  page: string;
  legalText: string;
  explanation: string;
  gdprMapping: {
    chapter: string;
    article: string;
    content: string;
  };
  controlType: string; // Procedural, Technical, Organizational, Contractual, or combination
  cybercrimeRisk: string;
}

export const enrichedArticles: EnrichedArticleData[] = [
  {
    lawNumber: "18-07",
    chapter: "TITRE I DISPOSITIONS GENERALES",
    articleNumber: "1",
    page: "11",
    legalText: "La présente loi a pour objet de fixer les règles de protection des personnes physiques dans le traitement des données à caractère personnel.",
    explanation: "Cette loi définit des règles pour assurer la protection des personnes physiques lors du traitement de leurs données personnelles.",
    gdprMapping: {
      chapter: "Chapter 1 - General provisions",
      article: "Art. 1 GDPR - Subject-matter and objectives",
      content: "This Regulation lays down rules relating to the protection of natural persons with regard to the processing of personal data and rules relating to the free movement of personal data."
    },
    controlType: "Procedural",
    cybercrimeRisk: "A private cosmetic medical clinic collects patients' personal data, including identity details, medical information, and photographs, for the purpose of providing medical services. After a medical error causes serious harm to a patient, the patient intends to initiate legal proceedings against the clinic. Using the personal data in its possession, the clinic threatens to disclose confidential medical information to the media in order to damage the patient's reputation and discourage legal action. The patient was neither informed nor did they consent to such use of their data. This scenario demonstrates how personal data can be misused to pressure individuals and violate their rights when clear data protection rules are not respected."
  },
  {
    lawNumber: "18-07",
    chapter: "TITRE I DISPOSITIONS GENERALES",
    articleNumber: "2",
    page: "11",
    legalText: "Le traitement des données à caractère personnel, quelle que soit son origine ou sa forme, doit se faire dans le cadre du respect de la dignité humaine, de la vie privée, des libertés publiques et ne doit pas porter atteinte aux droits des personnes, à leur honneur et à leur réputation.",
    explanation: "Le traitement des données personnelles doit respecter la dignité, la vie privée et les droits des personnes.",
    gdprMapping: {
      chapter: "Chapter 2 - Principles",
      article: "Art. 5 GDPR - Principles relating to processing of personal data 1.(a)",
      content: "processed lawfully, fairly and in a transparent manner in relation to the data subject ('lawfulness, fairness and transparency');"
    },
    controlType: "Procedural",
    cybercrimeRisk: "A social media company collects users' photos and personal opinions to improve engagement. Without proper safeguards, it uses this data to publicly profile users, ranking them by lifestyle, beliefs, or appearance. Some users are stigmatized or face reputational harm at work or in their communities because their personal data was shared or misused."
  },
  {
    lawNumber: "18-07",
    chapter: "TITRE I DISPOSITIONS GENERALES",
    articleNumber: "3",
    page: "11",
    legalText: `Aux fins de la présente loi, on entend par :
« Données à caractère personnel » : toute information, quel qu'en soit son support, concernant une personne identifiée ou identifiable, ci-dessous dénommée « personne concernée », d'une manière directe ou indirecte, notamment par référence à un numéro d'identification ou à un ou plusieurs éléments spécifiques de son identité physique, physiologique, génétique, biométrique, psychique, économique, culturelle ou sociale ;
« Personne concernée » : toute personne physique dont les données à caractère personnel font l'objet d'un traitement ;
« Traitement des données à caractère personnel », ci-dessous dénommé « traitement » : toute opération ou tout ensemble d'opérations effectués à l'aide de moyens ou de procédés automatisés ou non et appliquées à des données à caractère personnel, telles que la collecte, l'enregistrement, l'organisation, la conservation, l'adaptation ou la modification, l'extraction, la consultation, l'utilisation, la communication par transmission, la diffusion ou toute autre forme de mise à disposition, le rapprochement ou l'interconnexion, ainsi que le verrouillage, le cryptage, l'effacement ou la destruction ;
« Consentement de la personne concernée » : toute manifestation de volonté, en connaissance de cause, par laquelle la personne concernée ou son représentant légal, accepte que ses données personnelles fassent l'objet d'un traitement manuel ou électronique ;
« Traitement automatisé » : opérations effectuées en totalité ou en partie à l'aide de procédés automatisés tels que l'enregistrement des données, l'application à ces données d'opérations logiques et/ou arithmétiques, leur modification, effacement, extraction ou diffusion ;
« Données sensibles » : données à caractère personnel qui révèlent l'origine raciale ou ethnique, les opinions politiques, les convictions religieuses ou philosophiques ou l'appartenance syndicale de la personne concernée ou qui sont relatives à sa santé y compris ses données génétiques ;
« Contenu illicite » : tout contenu contraire aux lois en vigueur, notamment, le contenu à caractère subversif ou pouvant porter atteinte à l'ordre public et le contenu à caractère pornographique ou contraire aux bonnes mœurs ;
« Données génétiques » : toutes données concernant les caractères héréditaires d'un individu ou d'un groupe d'individus apparentés ;
« Données dans le domaine de la santé » : toute information concernant l'état physique et/ou mental de la personne concernée, y compris ses données génétiques ;
« Fichier » tout ensemble de données structuré et regroupé susceptible d'être consulté selon des critères déterminés ;
« Communication électronique » : toute émission, transmission ou réception de signes, de signaux, d'écrits, d'images ou de sons, de données, ou de renseignements de toute nature par fil, voie optique ou électromagnétique ;
« Responsable du traitement » : personne physique ou morale, publique ou privée ou toute autre entité qui, seule ou conjointement avec d'autres, détermine les finalités et les moyens du traitement de données ;
« Sous-traitant » : toute personne physique ou morale, publique ou privée ou toute autre entité qui traite des données à caractère personnel pour le compte du responsable du traitement ;
« Tiers » : toute personne physique ou morale, publique ou privée ou toute autre entité autre que la personne concernée, le responsable du traitement, le sous-traitant et les personnes qui, placés sous l'autorité directe du responsable du traitement ou du sous-traitant, sont habilités à traiter les données ;
« Destinataire » : personne physique ou morale, autorité publique, service ou toute autre entité qui reçoit communication des données à caractère personnel ;
« Cession ou communication » : toute divulgation ou communication d'une donnée portée à la connaissance d'une personne autre que la personne concernée ;
« Interconnexion des données » : tout mécanisme de connexion consistant en la mise en relation de données traitées pour une finalité déterminée avec d'autres données traitées pour des finalités identiques ou non par le même responsable du traitement ou par un ou plusieurs autres responsables de traitement ;
« L'Autorité nationale » : autorité nationale de protection des données à caractère personnel prévue dans la présente loi ;
« Fournisseur de services » : 1 - toute entité publique ou privée qui offre aux utilisateurs de ses services, la possibilité de communiquer au moyen d'un système informatique et/ou d'un système de télécommunication ; 2- toute autre entité traitant ou stockant des données informatiques pour ce service de communication ou les utilisateurs.
« Prospection directe » : toute sollicitation effectuée au moyen de l'envoi de message, quel qu'en soit le support ou la nature, destinée à promouvoir, directement ou indirectement, des biens, des services ou l'image d'une personne vendant des biens ou fournissant des services.
« Fermeture des données » : les rendre inaccessibles.`,
    explanation: "Définition des termes importants de la loi : données à caractère personnel (informations sur une personne), personne concernée (la personne), traitement (utiliser des données), consentement (accord de la personne), traitement automatisé (traitement par ordinateur), données sensibles (informations très privées), responsable du traitement (celui qui décide), sous-traitant (celui qui exécute), tiers/destinataire (autres personnes), autorité nationale (organisme de contrôle), prospection directe (publicité), fermeture des données (bloquer l'accès).",
    gdprMapping: {
      chapter: "Chapter 1 - General provisions",
      article: "Art. 4 GDPR - Definitions",
      content: "Comprehensive definitions of personal data, processing, controller, processor, consent, sensitive data, filing system, etc."
    },
    controlType: "Procedural",
    cybercrimeRisk: "A private cosmetic surgery clinic collects detailed personal data of clients, including health information, biometric data (facial scans), and genetic markers for customized treatments. The clinic stores this data in a filing system but does not secure it properly. An employee leaks clients' personal health and biometric information online to promote competing services or intimidate clients. Clients are exposed to privacy violations, reputational harm, and potential psychological distress. This scenario demonstrates why clear definitions (what counts as personal data, processing, sensitive data, controller, etc.) are crucial to correctly identify responsibilities and prevent misuse."
  },
  {
    lawNumber: "18-07",
    chapter: "TITRE I DISPOSITIONS GENERALES",
    articleNumber: "4",
    page: "12",
    legalText: `La présente loi s'applique au traitement automatisé en tout ou en partie des données à caractère personnel, ainsi qu'au traitement non automatisé de données à caractère personnel contenues ou appelées à figurer dans des fichiers manuels.
La présente loi s'applique au traitement des données à caractère personnel effectué par des organismes publics ou des personnes privées :
1- lorsqu'il est effectué par une personne physique ou morale dont le responsable est établi sur le territoire algérien ou sur le territoire d'un Etat dont la législation est reconnue équivalente à la législation nationale en matière de protection des données à caractère personnel.
Est considéré comme établi en Algérie, le responsable d'un traitement qui exerce une activité sur le territoire algérien dans le cadre d'une installation, quelle que soit sa forme juridique ;
2- lorsque le responsable n'est pas établi sur le territoire algérien mais recourt, à des fins de traitement des données à caractère personnel, à des moyens automatisés ou non, situés sur le territoire algérien, à l'exclusion des traitements qui ne sont utilisés qu'à des fins de transit sur le territoire national.
Dans ce cas, le responsable du traitement doit notifier à l'autorité nationale, l'identité de son représentant installé en Algérie qui, sans préjudice de sa responsabilité personnelle, se substitue à lui dans tous ses droits et obligations résultant des dispositions de la présente loi et des textes pris pour son application.`,
    explanation: "Le champ d'application de la loi couvre les traitements automatisés et non automatisés des données à caractère personnel. La loi s'applique lorsqu'il existe un lien avec le territoire algérien (responsable établi en Algérie ou utilisant des moyens situés sur le territoire algérien).",
    gdprMapping: {
      chapter: "Chapter 1 - General provisions",
      article: "Art. 3 GDPR - Territorial scope",
      content: "This Regulation applies to the processing of personal data in the context of the activities of an establishment of a controller or a processor in the Union, regardless of whether the processing takes place in the Union or not."
    },
    controlType: "Procedural",
    cybercrimeRisk: "A multinational company established in Algeria processes the personal data of Algerian citizens, then later opens a subsidiary abroad and transfers part of its data processing to this foreign branch. Assuming that operating outside Algerian territory exempts it from Algerian data protection law, the company continues processing Algerian citizens' data without complying with legal safeguards or notifying the national authority."
  },
  {
    lawNumber: "18-07",
    chapter: "TITRE I DISPOSITIONS GENERALES",
    articleNumber: "5",
    page: "12",
    legalText: `La présente loi s'applique au traitement automatisé en tout ou en partie des données à caractère personnel, ainsi qu'au traitement non automatisé de données à caractère personnel contenues ou appelées à figurer dans des fichiers manuels.
La présente loi s'applique au traitement des données à caractère personnel effectué par des organismes publics ou des personnes privées :
1- lorsqu'il est effectué par une personne physique ou morale dont le responsable est établi sur le territoire algérien ou sur le territoire d'un Etat dont la législation est reconnue équivalente à la législation nationale en matière de protection des données à caractère personnel.
Est considéré comme établi en Algérie, le responsable d'un traitement qui exerce une activité sur le territoire algérien dans le cadre d'une installation, quelle que soit sa forme juridique ;
2- lorsque le responsable n'est pas établi sur le territoire algérien mais recourt, à des fins de traitement des données à caractère personnel, à des moyens automatisés ou non, situés sur le territoire algérien, à l'exclusion des traitements qui ne sont utilisés qu'à des fins de transit sur le territoire national.
Dans ce cas, le responsable du traitement doit notifier à l'autorité nationale, l'identité de son représentant installé en Algérie qui, sans préjudice de sa responsabilité personnelle, se substitue à lui dans tous ses droits et obligations résultant des dispositions de la présente loi et des textes pris pour son application.`,
    explanation: "La loi s'applique à tous les traitements de données personnelles, qu'ils soient informatisés ou manuels, réalisés par des organismes publics ou privés, dès lors que le traitement est effectué en Algérie ou qu'il utilise des moyens situés sur le territoire algérien (Traitement automatisé ou non automatisé, y compris fichiers manuels)",
    gdprMapping: {
      chapter: "Chapter 1 - General provisions",
      article: "Art. 2 GDPR - Material scope / Art. 4 GDPR - Definitions (7)",
      content: "This Regulation applies to the processing of personal data wholly or partly by automated means and to the processing other than by automated means of personal data which form part of a filing system or are intended to form part of a filing system. Controller means the natural or legal person, public authority, agency or other body which, alone or jointly with others, determines the purposes and means of the processing of personal data."
    },
    controlType: "Organizational, Procedural",
    cybercrimeRisk: "Some companies try to avoid data protection obligations by storing personal data of clients or employees on paper instead of electronic systems, believing that manual files are easy to be manipulated, changed or hidden. In reality, both GDPR and Algerian Law 18-07 protect personal data whether it is in paper or digital form. If an investigation finds that the organization mishandles these data, it can face serious legal consequences."
  },
  {
    lawNumber: "18-07",
    chapter: "TITRE I DISPOSITIONS GENERALES",
    articleNumber: "6",
    page: "12",
    legalText: `Sont exclues de l'application de la présente loi, les données à caractère personnel :
1- traitées par une personne physique dans le cadre exclusif de ses activités personnelles ou domestiques, à condition qu'elles ne soient pas destinées à une communication à des tiers ou à la diffusion ;
2- recueillies et traitées dans l'intérêt de la défense et de la sécurité nationales ;
3- recueillies et traitées à des fins de prévention, de poursuites et de répression des infractions ainsi que celles contenues dans les bases de données judiciaires lesquelles sont régies par les textes relatifs à leur création et soumises à l'article 10 de la présente loi.`,
    explanation: "La loi ne s'applique pas aux données utilisées à titre personnel ou domestique, sans diffusion à des tiers ; utilisées pour la défense et la sécurité nationales ; utilisées pour la prévention et la répression des infractions, y compris les bases de données judiciaires.",
    gdprMapping: {
      chapter: "Chapter 1 - General provisions",
      article: "Art. 2 GDPR - Material scope 2. (a), (b) and (c)",
      content: "This Regulation does not apply to the processing of personal data: (a) in the course of an activity which falls outside the scope of Union law; (b) by the Member States when carrying out activities which fall within the scope of Chapter 2 of Title V of the TEU; (c) by a natural person in the course of a purely personal or household activity."
    },
    controlType: "Procedural",
    cybercrimeRisk: "Many individuals may rely on GDPR or Algerian Law 18-07 without fully understanding their provisions, assuming these laws provide absolute protection of personal data. In reality, both regulations include specific limitations and exemptions, and there are situations where individuals cannot prevent the processing of their data or successfully challenge an organization."
  },
  {
    lawNumber: "18-07",
    chapter: "TITRE II - Chapitre I",
    articleNumber: "7",
    page: "12",
    legalText: `Le traitement des données à caractère personnel ne peut être effectué qu'avec le consentement exprès de la personne concernée.
Si la personne concernée est incapable ou interdite, le consentement est régi par les règles du droit commun.
La personne concernée peut, à tout moment, se rétracter.
Les données à caractère personnel objet du traitement ne peuvent être communiquées à un tiers que pour la réalisation de fins directement liées aux fonctions du responsable du traitement et du destinataire et sous réserve du consentement préalable de la personne concernée.
Toutefois, ledit consentement n'est pas exigé si le traitement est nécessaire :
— au respect d'une obligation légale à laquelle est soumise la personne concernée ou le responsable du traitement ;
— à la sauvegarde de la vie de la personne concernée ;
— à l'exécution d'un contrat auquel la personne concernée est partie ou à l'exécution de mesures précontractuelles prises à la demande de celle-ci ;
— à la sauvegarde d'intérêts vitaux de la personne concernée, si elle est physiquement ou juridiquement dans l'incapacité de donner son consentement ;
— à l'exécution d'une mission d'intérêt public ou relevant de l'exercice de l'autorité publique, dont est investi le responsable du traitement ou le tiers auquel les données sont communiquées ;
— à la réalisation d'un intérêt légitime poursuivi par le responsable du traitement ou par le destinataire, sous réserve de l'intérêt et/ou des droits et libertés fondamentaux de la personne concernée.`,
    explanation: "Le traitement des données nécessite le consentement exprès de la personne, sauf exceptions: obligation légale, sauvegarde de la vie, exécution d'un contrat, mission d'intérêt public, ou intérêt légitime (sous réserve des droits fondamentaux).",
    gdprMapping: {
      chapter: "Chapter 2 - Principles",
      article: "Art. 6 GDPR - Lawfulness of processing",
      content: "Processing shall be lawful only if: (a) the data subject has given consent; (b) necessary for contract performance; (c) necessary for legal obligation; (d) necessary to protect vital interests; (e) necessary for public interest; (f) necessary for legitimate interests."
    },
    controlType: "Procedural",
    cybercrimeRisk: "A multinational company providing online services to Algerian users collects and processes their personal data, even though its headquarters are located abroad. The company cannot assume that it is exempt from Algerian data protection law. Under Law 18-07, it must process personal data in accordance with lawful bases and respect users' rights. Failure to do so may result in legal sanctions and expose individuals to privacy violations, identity misuse, or reputational harm."
  },
  {
    lawNumber: "18-07",
    chapter: "TITRE II - Chapitre I",
    articleNumber: "8",
    page: "12",
    legalText: "Le traitement des données à caractère personnel qui concerne un enfant ne peut s'effectuer qu'après l'obtention du consentement de son représentant légal ou, le cas échéant, de l'autorisation du juge compétent.",
    explanation: "Les données d'un enfant nécessitent l'accord du représentant légal. Le juge peut autoriser le traitement sans cet accord si c'est dans l'intérêt de l'enfant.",
    gdprMapping: {
      chapter: "Chapter 2 - Principles",
      article: "Art. 8 GDPR - Conditions applicable to child's consent",
      content: "Where the child is below the age of 16 years, processing shall be lawful only if and to the extent that consent is given or authorised by the holder of parental responsibility over the child."
    },
    controlType: "Procedural",
    cybercrimeRisk: "Online platforms like Roblox, which are popular among children, allow user interaction and content sharing. Without proper parental consent or oversight, children's personal data could be collected and misused. For example, some adult users may harass, bully, or manipulate children, while the platform stores sensitive information without parental approval."
  },
  {
    lawNumber: "18-07",
    chapter: "TITRE II - Chapitre I",
    articleNumber: "9",
    page: "13",
    legalText: "Les données personnelles doivent être : a) traitées de manière licite et loyale ; b) collectées pour des finalités déterminées ; c) adéquates, pertinentes et non excessives ; d) exactes et mises à jour ; e) conservées pendant une durée n'excédant pas celle nécessaire.",
    explanation: "Les données personnelles doivent être traitées de manière légale et loyale, collectées pour des buts précis, pertinentes, exactes, et conservées seulement le temps nécessaire.",
    gdprMapping: {
      chapter: "Chapter 2 - Principles",
      article: "Art. 5 GDPR - Principles relating to processing",
      content: "Personal data shall be: (a) processed lawfully, fairly and transparently; (b) collected for specified purposes; (c) adequate, relevant and limited; (d) accurate and kept up to date; (e) kept for no longer than necessary."
    },
    controlType: "Procedural",
    cybercrimeRisk: "A company collects personal data from its customers but keeps outdated records, stores more data than necessary and uses it for purposes unrelated to the original collection. The company violates the principles of data protection and the controller is responsible for these breaches may face enforcement actions from the national authority."
  },
  {
    lawNumber: "18-07",
    chapter: "TITRE II - Chapitre I",
    articleNumber: "10",
    page: "13",
    legalText: "Les données à caractère personnel relatives aux infractions, peines et mesures de sûreté, ne peuvent être traitées que par l'autorité judiciaire, les autorités publiques, les personnes morales qui gèrent un service public et les auxiliaires de justice.",
    explanation: "Les données sur infractions et peines ne peuvent être traitées que par les autorités judiciaires, publiques ou les auxiliaires de justice. Le traitement doit préciser le responsable, la finalité, les personnes concernées, les tiers, l'origine et la sécurité des données.",
    gdprMapping: {
      chapter: "Chapter 2 - Principles",
      article: "Art. 10 GDPR - Processing of personal data relating to criminal convictions",
      content: "Processing of personal data relating to criminal convictions and offences shall be carried out only under the control of official authority or when authorised by law."
    },
    controlType: "Procedural",
    cybercrimeRisk: "A public agency collects data on criminal offenses and penalties but shares this information with unauthorized private companies and fails to document the purpose, recipients, or security measures."
  },
  {
    lawNumber: "18-07",
    chapter: "TITRE II - Chapitre I",
    articleNumber: "11",
    page: "13",
    legalText: "Aucune décision de justice impliquant une appréciation sur le comportement d'une personne ne peut avoir pour fondement un traitement automatisé de données personnelles destiné à évaluer certains aspects de sa personnalité.",
    explanation: "Aucune décision juridique ne peut se baser uniquement sur un traitement automatisé évaluant la personnalité d'une personne, sauf pour les contrats où la personne peut donner son avis ou pour répondre à ses demandes.",
    gdprMapping: {
      chapter: "Chapter 3 - Rights of the data subject",
      article: "Art. 22 GDPR - Automated individual decision-making",
      content: "The data subject shall have the right not to be subject to a decision based solely on automated processing, including profiling, which produces legal effects."
    },
    controlType: "Procedural, Contractual",
    cybercrimeRisk: "A bank uses an automated system to evaluate loan applicants and automatically rejects some applicants based solely on their credit behavior and personality profiling, without giving them a chance to contest or provide additional information."
  },
  {
    lawNumber: "18-07",
    chapter: "TITRE II - Chapitre II - Section I",
    articleNumber: "12",
    page: "13",
    legalText: "Nonobstant toute disposition législative contraire, toute opération de traitement des données à caractère personnel, est soumise à une déclaration préalable à l'autorité nationale ou à son autorisation.",
    explanation: "Tout traitement de données personnelles doit être déclaré ou autorisé par l'autorité nationale, même si d'autres lois le permettent autrement.",
    gdprMapping: {
      chapter: "Chapter 4 - Controller and processor",
      article: "Art. 24 GDPR - Responsibility of the controller",
      content: "The controller shall implement appropriate technical and organisational measures to ensure and to be able to demonstrate that processing is performed in accordance with this Regulation."
    },
    controlType: "Procedural, Contractual",
    cybercrimeRisk: "A company starts collecting customer personal data for marketing purposes but does not declare or obtain authorization from the national authority, assuming other laws allow it."
  },
  {
    lawNumber: "18-07",
    chapter: "TITRE II - Chapitre II - Section I",
    articleNumber: "13",
    page: "13",
    legalText: "La déclaration préalable est déposée auprès de l'autorité nationale. Un récépissé de dépôt est remis dans les 48 heures. Le responsable du traitement peut mettre en œuvre le traitement dès réception du récépissé.",
    explanation: "Le responsable déclare le traitement à l'autorité nationale (en ligne), reçoit un accusé de réception sous 48 h, et peut commencer le traitement.",
    gdprMapping: {
      chapter: "Chapter 2 - Principles",
      article: "Art. 5 GDPR - Principles / Art. 6 GDPR - Lawfulness",
      content: "The controller shall be responsible for, and be able to demonstrate compliance with principles. Processing shall be lawful only if certain conditions apply."
    },
    controlType: "Organizational, Procedural",
    cybercrimeRisk: "A company plans to collect and process personal data for several related projects but does not submit a prior declaration to the national authority. Without the receipt confirming compliance, the company begins processing data. This violates Algerian Law 18-07."
  },
  {
    lawNumber: "18-07",
    chapter: "TITRE II - Chapitre II - Section I",
    articleNumber: "14",
    page: "13",
    legalText: "La déclaration doit comprendre : le nom et l'adresse du responsable, la nature et finalités du traitement, les catégories de personnes et données, les destinataires, les transferts, la durée de conservation, les droits, les mesures de sécurité, les interconnexions et sous-traitances.",
    explanation: "La déclaration doit indiquer le responsable, les caractéristiques et finalités du traitement, les catégories de données, les destinataires, les transferts, la durée de conservation, les droits, la sécurité, et les interconnexions.",
    gdprMapping: {
      chapter: "Chapter 3 - Rights of the data subject",
      article: "Art. 30 GDPR - Records of processing activities",
      content: "Each controller shall maintain a record of processing activities containing: name/contact, purposes, categories of data subjects and data, recipients, transfers, retention periods, security measures."
    },
    controlType: "Technical, Organizational, Procedural, Contractual",
    cybercrimeRisk: "The declaration submitted to the national authority is incomplete, outdated, or no longer reflects the actual characteristics of the processing activity. Over time, the data controller may introduce new purposes, interconnect information systems, engage third-party processors, or initiate international data transfers without updating the declared information."
  },
  {
    lawNumber: "18-07",
    chapter: "TITRE II - Chapitre II - Section I",
    articleNumber: "15",
    page: "13-14",
    legalText: "L'autorité nationale fixe la liste des catégories de traitements qui font l'objet d'une déclaration simplifiée (éléments 1-6 de l'article 14 uniquement).",
    explanation: "L'autorité nationale définit quels traitements de données peu risqués ou non automatisés peuvent être déclarés avec une procédure simplifiée.",
    gdprMapping: {
      chapter: "Chapter 4 - Controller and processor",
      article: "Art. 30 GDPR - Records of processing activities 5.",
      content: "The obligations shall not apply to an enterprise employing fewer than 250 persons unless the processing is likely to result in a risk to rights and freedoms or includes special categories of data."
    },
    controlType: "Organizational, Procedural",
    cybercrimeRisk: "A delivery startup in Algiers submitted a simplified declaration for 'Standard Employee Attendance Tracking,' but later added facial recognition vending machines without updating their paperwork. They treated this biometric upgrade as a minor procedural tweak, ignoring that sensitive biometrics are excluded from simplified lists."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE II PRINCIPES FONDAMENTAUX DE PROTECTION DES DONNEES A CARACTERE PERSONNEL Chapitre II Des procédures préalables au traitement Section I La déclaration",
    "articleNumber": "16",
    "page": "14",
    "legalText": "L'obligation de déclaration ne s'applique pas aux traitements ayant pour seul objet la tenue d'un registre qui est ouvert à la consultation du public ou de toute personne justifiant d'un intérêt légitime. Toutefois, dans ces cas, il doit être désigné un responsable du traitement des données dont l'identité est rendue publique et notifiée à l’autorité nationale et qui est responsable de l'application des dispositions relatives aux droits des personnes concernées prévues par la présente loi. Le responsable du traitement dispensé de déclaration doit communiquer à toute personne qui en fait la demande, les informations relatives à la finalité du traitement, à l'identité et l’adresse du responsable du traitement, aux données traitées et à leurs destinataires.",
    "explanation": "Les registres publics ne sont pas obligés de faire une déclaration, mais ils doivent avoir un responsable clairement identifié et être transparents sur l’utilisation des données.",
    "gdprMapping": {
      "chapter": "Chapter 3 - Rights of the data subject",
      "article": "Art. 14 GDPR - Information to be provided where personal data have not been obtained from the data subject 5. (b)",
      "content": "(b) the provision of such information proves impossible or would involve a disproportionate effort, in particular for processing for archiving purposes in the public interest, scientific or historical research purposes or statistical purposes, subject to the conditions and safeguards referred to in Article 89(1) or in so far as the obligation referred to in paragraph 1 of this Article is likely to render impossible or seriously impair the achievement of the objectives of that processing. In such cases the controller shall take appropriate measures to protect the data subject’s rights and freedoms and legitimate interests, including making the information publicly available;"
    },
    "controlType": "Organizational, Procedural",
    "cybercrimeRisk": "A professional association that maintains a mandatory public directory of its members; because the law waives the formal filing for such registers, the association fails to officially appoint a Privacy Lead or establish a protocol for public inquiries. The risk culminates when a member of the public demands to know how their personal details are being shared with third-party marketers scraping the site. Because the association lacks the internal organizational structure to provide the \"purposes, identities, and recipients\" mandated by the law, they fall into a state of non-compliance. Even though the processing itself is legal, the lack of transparency and the failure to notify the National Authority of a designated responsible officer triggers a regulatory penalty, proving that transparency obligations remain even when administrative paperwork is waived."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE II PRINCIPES FONDAMENTAUX DE PROTECTION DES DONNEES A CARACTERE PERSONNEL Chapitre II Des procédures préalables au traitement Section II De l’autorisation",
    "articleNumber": "17",
    "page": "14",
    "legalText": "Lorsqu’il apparaît à l’autorité nationale, à l'examen de la déclaration qui lui est fournie, que le traitement envisagé présente des dangers manifestes pour le respect et la protection de la vie privée et des libertés et droits fondamentaux des personnes, elle décide de soumettre ledit traitement au régime d'autorisation préalable. La décision de l’autorité nationale doit être motivée et notifiée au responsable du traitement dans les dix (10) jours du dépôt de la déclaration.",
    "explanation": "En cas de risque important pour la vie privée ou les droits fondamentaux, l’autorité nationale peut imposer une autorisation préalable, avec une décision motivée notifiée sous 10 jours.",
    "gdprMapping": {
      "chapter": "Chapter 4 - Controller and processor Rights of the data subject Section 3 - Data protection impact assessment and prior consultation",
      "article": "Art. 36 GDPR - Prior consultation",
      "content": "1. The controller shall consult the supervisory authority prior to processing where a data protection impact assessment under Article 35 indicates that the processing would result in a high risk in the absence of measures taken by the controller to mitigate the risk. 2. 1Where the supervisory authority is of the opinion that the intended processing referred to in paragraph 1 would infringe this Regulation, in particular where the controller has insufficiently identified or mitigated the risk, the supervisory authority shall, within period of up to eight weeks of receipt of the request for consultation, provide written advice to the controller and, where applicable to the processor, and may use any of its powers referred to in Article 58. 2That period may be extended by six weeks, taking into account the complexity of the intended processing. 3The supervisory authority shall inform the controller and, where applicable, the processor, of any such extension within one month of receipt of the request for consultation together with the reasons for the delay. 4Those periods may be suspended until the supervisory authority has obtained information it has requested for the purposes of the consultation. 3. When consulting the supervisory authority pursuant to paragraph 1, the controller shall provide the supervisory authority with: (a) where applicable, the respective responsibilities of the controller, joint controllers and processors involved in the processing, in particular for processing within a group of undertakings; (b) the purposes and means of the intended processing; (c) the measures and safeguards provided to protect the rights and freedoms of data subjects pursuant to this Regulation; (d) where applicable, the contact details of the data protection officer; (e) the data protection impact assessment provided for in Article 35; and (f) any other information requested by the supervisory authority. 4. Member States shall consult the supervisory authority during the preparation of a proposal for a legislative measure to be adopted by a national parliament, or of a regulatory measure based on such a legislative measure, which relates to processing. 5. Notwithstanding paragraph 1, Member State law may require controllers to consult with, and obtain prior authorisation from, the supervisory authority in relation to processing by a controller for the performance of a task carried out by the controller in the public interest, including processing in relation to social protection and public health."
    },
    "controlType": "Organizational, Procedural",
    "cybercrimeRisk": "An organization submits a standard declaration for a new digital customer loyalty program that utilizes advanced behavioral tracking. The project team, assuming the processing is routine, invests heavily in infrastructure and marketing for an immediate launch. However, upon review, the National Authority determines that the nature of the tracking poses a danger to consumer privacy and formally reclassifies the project under the Prior Authorization regime."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE II PRINCIPES FONDAMENTAUX DE PROTECTION DES DONNEES A CARACTERE PERSONNEL Chapitre II Des procédures préalables au traitement Section II De l’autorisation",
    "articleNumber": "18",
    "page": "14",
    "legalText": "Est interdit le traitement des données sensibles. Toutefois, le traitement des données sensibles, peut être autorisé, pour des motifs d’intérêt public indispensable pour garantir l’exercice des fonctions légales ou statutaires du responsable du traitement ou lorsque la personne concernée a donné son consentement exprès, en cas d’une disposition légale qui le consacre ou avec l’autorisation de l’autorité nationale. Le traitement des données sensibles est autorisé aussi dans les cas où : a) le traitement est nécessaire à la défense d’intérêts vitaux de la personne concernée ou d’une autre personne et si la personne concernée se trouve dans l’incapacité physique ou juridique de donner son consentement ; b) le traitement est effectué, avec le consentement de la personne concernée, par une fondation, une association ou un organisme sans but lucratif de caractère politique, philosophique, religieux ou syndical, dans le cadre de ses activités légitimes, à condition que le traitement concerne les seuls membres de cet organisme ou les personnes qui entretiennent avec lui des contacts réguliers liés à sa finalité et que les données ne soient pas communiquées à des tiers sans le consentement des personnes concernées. c) le traitement porte sur des données manifestement rendues publiques par la personne concernée, dès lors que son consentement au traitement des données peut être déduit de ses déclarations ; d) le traitement est nécessaire à la reconnaissance, l’exercice ou la défense d’un droit en justice et est effectué exclusivement à cette fin ; e) le traitement de données génétiques à l’exclusion de celles effectuées par des médecins ou biologistes et qui sont nécessaires pour l’exercice de la médecine préventive, des diagnostics médicaux et d'administration de soins ou de traitement. En tout état de cause, les mesures de protection des données prévues par la présente loi demeurent garanties",
    "explanation": "Le traitement des données sensibles est interdit par défaut. Il peut être autorisé dans les cas suivants : • Motif d’intérêt public indispensable ou prévu par la loi. • Avec le consentement exprès de la personne concernée. • Nécessité pour protéger intérêts vitaux si la personne ne peut consentir. • Pour l’exercice ou la défense d’un droit en justice. • Données manifestement rendues publiques par la personne. • Par associations sans but lucratif, limité aux membres ou contacts réguliers, avec consentement et sans diffusion à des tiers. • Traitement de certaines données génétiques à des fins médicales (hors médecins/biologistes pour soins). Dans tous les cas, les garanties de protection prévues par la loi doivent être respectées.",
    "gdprMapping": {
      "chapter": "Chapter 2 - Principles",
      "article": "Art. 9 GDPR - Processing of special categories of personal data",
      "content": "1. Processing of personal data revealing racial or ethnic origin, political opinions, religious or philosophical beliefs, or trade union membership, and the processing of genetic data, biometric data for the purpose of uniquely identifying a natural person, data concerning health or data concerning a natural person’s sex life or sexual orientation shall be prohibited. 2. Paragraph 1 shall not apply if one of the following applies: (a) the data subject has given explicit consent to the processing of those personal data for one or more specified purposes, except where Union or Member State law provide that the prohibition referred to in paragraph 1 may not be lifted by the data subject; (b) processing is necessary for the purposes of carrying out the obligations and exercising specific rights of the controller or of the data subject in the field of employment and social security and social protection law in so far as it is authorised by Union or Member State law or a collective agreement pursuant to Member State law providing for appropriate safeguards for the fundamental rights and the interests of the data subject; (c) processing is necessary to protect the vital interests of the data subject or of another natural person where the data subject is physically or legally incapable of giving consent; (d) processing is carried out in the course of its legitimate activities with appropriate safeguards by a foundation, association or any other not-for-profit body with a political, philosophical, religious or trade union aim and on condition that the processing relates solely to the members or to former members of the body or to persons who have regular contact with it in connection with its purposes and that the personal data are not disclosed outside that body without the consent of the data subjects; (e) processing relates to personal data which are manifestly made public by the data subject; (f) processing is necessary for the establishment, exercise or defence of legal claims or whenever courts are acting in their judicial capacity; (g) processing is necessary for reasons of substantial public interest, on the basis of Union or Member State law which shall be proportionate to the aim pursued, respect the essence of the right to data protection and provide for suitable and specific measures to safeguard the fundamental rights and the interests of the data subject; (h) processing is necessary for the purposes of preventive or occupational medicine, for the assessment of the working capacity of the employee, medical diagnosis, the provision of health or social care or treatment or the management of health or social care systems and services on the basis of Union or Member State law or pursuant to contract with a health professional and subject to the conditions and safeguards referred to in paragraph 3; (i) processing is necessary for reasons of public interest in the area of public health, such as protecting against serious cross-border threats to health or ensuring high standards of quality and safety of health care and of medicinal products or medical devices, on the basis of Union or Member State law which provides for suitable and specific measures to safeguard the rights and freedoms of the data subject, in particular professional secrecy; (j) processing is necessary for archiving purposes in the public interest, scientific or historical research purposes or statistical purposes in accordance with Article 89(1) based on Union or Member State law which shall be proportionate to the aim pursued, respect the essence of the right to data protection and provide for suitable and specific measures to safeguard the fundamental rights and the interests of the data subject. 3. Personal data referred to in paragraph 1 may be processed for the purposes referred to in point (h) of paragraph 2 when those data are processed by or under the responsibility of a professional subject to the obligation of professional secrecy under Union or Member State law or rules established by national competent bodies or by another person also subject to an obligation of secrecy under Union or Member State law or rules established by national competent bodies. 4. Member States may maintain or introduce further conditions, including limitations, with regard to the processing of genetic data, biometric data or data concerning health."
    },
    "controlType": "Organizational, Procedural",
    "cybercrimeRisk": "A large grocery chain submits a standard declaration for a new digital customer loyalty program that utilizes advanced behavioral tracking. The project team, assuming the processing is routine, invests heavily in infrastructure and marketing for an immediate launch. However, upon review, the National Authority discovers the algorithm tracks \"purchasing triggers\" related to chronic illness medication and religious dietary habits. Because the system profiles sensitive health and religious data without explicit consent, the Authority determines the project poses a danger to consumer privacy and formally reclassifies it under the Prior Authorization regime."
  },
  {
  "lawNumber": "18-07",
  "chapter": "TITRE II PRINCIPES FONDAMENTAUX DE PROTECTION DES DONNEES A CARACTERE PERSONNEL Chapitre II Des procédures préalables au traitement Section II De l’autorisation",
  "articleNumber": "19",
  "page": "14",
  "legalText": "L’interconnexion de fichiers relevant d’une ou de plusieurs personnes morales gérant un service public et dont les finalités correspondent à des intérêts publics différents doit faire l’objet d’une autorisation de l’autorité nationale. L’interconnexion de fichiers relevant de personnes physiques et dont les finalités principales sont différentes est également soumise à autorisation de l’autorité nationale. L’interconnexion des fichiers doit permettre d’atteindre des objectifs légaux et légitimes pour les responsables des traitements. Elle ne peut entraîner de discrimination ou de réduction des droits, des libertés et des garanties pour les personnes concernées. Les modalités d’application du présent article sont, le cas échéant, fixées par voie réglementaire.",
  "explanation": "L’interconnexion de fichiers provenant de différentes entités publiques ou privées, poursuivant des finalités distinctes, est soumise à une autorisation préalable de l’autorité nationale. Cette interconnexion doit rester légitime, proportionnée et ne pas porter atteinte aux droits, libertés et garanties des personnes concernées.",
  "gdprMapping": {
    "chapter": "Chapter IV – Controller and processor / Section 3 – Data protection impact assessment and prior consultation",
    "article": "Art. 35 GDPR – Data protection impact assessment",
    "content": "Where processing operations, particularly those involving the combination or interconnection of datasets with different purposes, are likely to result in a high risk to the rights and freedoms of natural persons, the controller must carry out a data protection impact assessment prior to processing."
  },
  "controlType": "Technical, Organizational, Procedural",
  "cybercrimeRisk": "A public transport authority plans to interconnect its passenger usage database with national tax and social welfare databases to automatically adjust ticket pricing. Because these databases belong to different public services with incompatible purposes, the interconnection creates a serious risk of unlawful profiling and discriminatory treatment of citizens."
},
{
  "lawNumber": "18-07",
  "chapter": "TITRE II PRINCIPES FONDAMENTAUX DE PROTECTION DES DONNEES A CARACTERE PERSONNEL Chapitre II Des procédures préalables au traitement Section II De l’autorisation",
  "articleNumber": "20",
  "page": "14",
  "legalText": "La demande d’autorisation doit comprendre les informations prévues à l’article 14 de la présente loi. L’autorité nationale doit rendre sa décision dans un délai de deux (2) mois de sa saisine ; ce délai peut être prorogé, par décision motivée de son président, pour une même durée. Lorsque l’autorité nationale ne s'est pas prononcée dans le délai prévu par le présent article, la demande d'autorisation est réputée rejetée.",
  "explanation": "La demande d’autorisation doit contenir toutes les informations exigées par la loi. L’autorité nationale dispose d’un délai maximal de deux mois, prolongeable une seule fois, pour statuer. En cas de silence de l’administration à l’expiration de ce délai, la demande est considérée comme rejetée.",
  "gdprMapping": {
    "chapter": "Chapter IV – Controller and processor / Section 3 – Data protection impact assessment and prior consultation",
    "article": "Art. 36 GDPR – Prior consultation",
    "content": "Controllers must consult the supervisory authority prior to processing where a data protection impact assessment indicates a high residual risk. The supervisory authority may issue advice within defined time limits, reinforcing procedural oversight."
  },
  "controlType": "Organizational, Procedural",
  "cybercrimeRisk": "A startup developing a biometric payment system submits an authorization request and invests heavily before approval. Due to an extension of the review period and administrative silence, the request is implicitly rejected, resulting in severe financial losses and unusable biometric infrastructure."
},
{
  "lawNumber": "18-07",
  "chapter": "TITRE II PRINCIPES FONDAMENTAUX DE PROTECTION DES DONNEES A CARACTERE PERSONNEL Chapitre II Des procédures préalables au traitement Section II De l’autorisation",
  "articleNumber": "21",
  "page": "14",
  "legalText": "Les traitements de données à caractère personnel ayant une finalité d'intérêt public de recherche, d'étude ou d'évaluation dans le domaine de la santé sont autorisés par l’autorité nationale, dans le respect des principes définis par la présente loi et en fonction de l'intérêt public que la recherche, l'étude ou l'évaluation présente. L’autorité nationale peut, par décision unique, délivrer à un même demandeur une autorisation pour des traitements répondant à une même finalité, portant sur des catégories de données identiques et ayant des catégories de destinataires identiques.",
  "explanation": "Les traitements de données personnelles réalisés à des fins de recherche, d’étude ou d’évaluation dans le domaine de la santé et présentant un intérêt public peuvent être autorisés par l’autorité nationale. Une autorisation unique peut couvrir plusieurs traitements similaires effectués par le même responsable.",
  "gdprMapping": {
    "chapter": "Chapter II – Principles / Chapter IX – Specific processing situations",
    "article": "Art. 9(2)(j) and Art. 89 GDPR",
    "content": "The GDPR allows the processing of special categories of personal data for scientific research purposes in the public interest, subject to appropriate safeguards such as data minimisation, pseudonymisation, and proportionality."
  },
  "controlType": "Organizational, Procedural",
  "cybercrimeRisk": "A pharmaceutical consortium labels a commercial data analytics project as public health research to access sensitive patient data. The absence of genuine public interest leads the authority to suspend the project and require stricter scientific and ethical justification."
},
  {
    "lawNumber": "18-07",
    "chapter": "TITRE III DE L’AUTORITE NATIONALE DE PROTECTION DES DONNEES A CARACTERE PERSONNEL",
    "articleNumber": "22",
    "page": "15",
    "legalText": "Il est créé, auprès du Président de la République, une autorité administrative indépendante de protection des données à caractère personnel, désignée ci-après « l’autorité nationale », dont le siège est fixé à Alger. L’autorité nationale jouit de la personnalité morale et de l’autonomie financière et administrative. Le budget de l’autorité nationale est inscrit au budget de l’Etat et soumis au contrôle financier. L’autorité nationale élabore et adopte son règlement intérieur fixant son organisation et son fonctionnement.",
    "explanation": "Cet article crée une autorité nationale indépendante chargée de la protection des données personnelles. Elle dispose d’une personnalité morale et d’une autonomie administrative et financière, garantissant son indépendance vis-à-vis des pressions politiques ou économiques.",
    "gdprMapping": {
      "chapter": "Chapter 6 – Independent supervisory authorities / Section 1 – Independent status",
      "article": "Art. 52 GDPR – Independence",
      "content": "Supervisory authorities must act with complete independence and be provided with sufficient financial, human, and technical resources to effectively perform their tasks without external influence."
    },
    "controlType": "Organizational",
    "cybercrimeRisk": "An organization attempts to pressure the national authority to approve an intrusive loyalty program. Thanks to its financial and administrative independence, the authority refuses authorization without fear of political retaliation, blocking a privacy-invasive project."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE III DE L’AUTORITE NATIONALE DE PROTECTION DES DONNEES A CARACTERE PERSONNEL",
    "articleNumber": "23",
    "page": "15",
    "legalText": "L’autorité nationale est composée de personnalités qualifiées, de magistrats, de représentants du Parlement, d’institutions nationales des droits de l’Homme et de plusieurs ministères. Les membres sont choisis pour leur compétence juridique ou technique et nommés par décret présidentiel pour un mandat de cinq ans renouvelable.",
    "explanation": "La composition pluraliste de l’autorité nationale garantit un équilibre entre expertise juridique, technique et institutionnelle. Le mandat fixé et renouvelable assure stabilité et indépendance dans la prise de décision.",
    "gdprMapping": {
      "chapter": "Chapter 6 – Independent supervisory authorities / Section 1 – Independent status",
      "article": "Art. 53 GDPR – General conditions for members",
      "content": "Members of supervisory authorities must be appointed through transparent procedures and possess the qualifications and experience required to perform their duties independently."
    },
    "controlType": "Organizational",
    "cybercrimeRisk": "A company tries to mislead regulators using complex technical jargon. Because the authority includes senior judges and technical experts, the manipulation fails and the unlawful project remains blocked."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE III DE L’AUTORITE NATIONALE DE PROTECTION DES DONNEES A CARACTERE PERSONNEL",
    "articleNumber": "24",
    "page": "15",
    "legalText": "Avant leur installation, les membres de l’autorité nationale prêtent serment devant la Cour d’Alger, s’engageant à exercer leurs fonctions avec indépendance, impartialité, intégrité et à préserver la confidentialité des délibérations.",
    "explanation": "Le serment impose aux membres une obligation morale et juridique de neutralité, d’intégrité et de secret professionnel, renforçant la confiance et la lutte contre la corruption.",
    "gdprMapping": {
      "chapter": "Chapter 6 – Independent supervisory authorities / Section 1 – Independent status",
      "article": "Art. 54 GDPR – Rules on establishment (professional secrecy)",
      "content": "Members and staff of supervisory authorities are subject to professional secrecy regarding confidential information obtained in the course of their duties, both during and after their term of office."
    },
    "controlType": "Organizational",
    "cybercrimeRisk": "A company attempts to bribe a board member to leak confidential deliberations. Bound by a sworn oath and secrecy obligation, the member reports the attempt, leading to criminal prosecution and project cancellation."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE III DE L’AUTORITE NATIONALE DE PROTECTION DES DONNEES A CARACTERE PERSONNEL",
    "articleNumber": "25",
    "page": "15-16",
    "legalText": "L’autorité nationale veille à la conformité des traitements de données personnelles, délivre autorisations, reçoit déclarations, informe et conseille les acteurs, traite les plaintes, autorise les transferts internationaux, ordonne modifications, suppressions ou destructions de données, coopère avec des autorités étrangères, prononce des sanctions administratives et informe le procureur en cas d’infractions pénales.",
    "explanation": "Cet article définit l’ensemble des missions et pouvoirs de l’autorité nationale, couvrant prévention, contrôle, sanction et coopération internationale pour assurer une protection effective des données personnelles.",
    "gdprMapping": {
      "chapter": "Chapter 6 – Independent supervisory authorities / Section 2 – Competence, tasks and powers",
      "article": "Art. 58 GDPR – Powers",
      "content": "Supervisory authorities have investigative, corrective and sanctioning powers, including ordering compliance, deletion of data, suspension of processing and imposing administrative fines."
    },
    "controlType": "Technical, Organizational, Procedural",
    "cybercrimeRisk": "A retailer deploys AI-powered emotion-detection cameras without authorization. The authority orders immediate deletion of the database and notifies the public prosecutor, leading to server seizure and criminal charges."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE III DE L’AUTORITE NATIONALE DE PROTECTION DES DONNEES A CARACTERE PERSONNEL",
    "articleNumber": "26",
    "page": "16",
    "legalText": "Le président et les membres de l’autorité nationale doivent sauvegarder le caractère secret des données à caractère personnel et des informations dont ils ont eu connaissance à raison de leur qualité, même après la perte de celle-ci sauf dispositions contraires de la loi. Il est interdit au président de l’autorité nationale et à ses membres d'avoir, directement ou indirectement, des intérêts dans toute entreprise qui exerce ses activités dans le domaine du traitement des données à caractère personnel. Le président et les membres de l’autorité nationale bénéficient de la protection de l'État contre les menaces, outrages et attaques, de quelque nature que ce soit, dont ils peuvent faire l'objet en raison ou à l'occasion de l'accomplissement de leurs missions. Le régime indemnitaire des membres de l’autorité nationale et les conditions et modalités de son octroi sont fixés par voie réglementaire.",
    "explanation": "Règles pour le président et les membres : ils doivent garder le secret des informations, ne pas avoir d’intérêts directs ou indirects dans des entreprises de données personnelles, bénéficier de la protection de l’État, et leur rémunération est réglementée.",
    "gdprMapping": {
      "chapter": "Chapter 6 – Independent supervisory authorities / Section 1 – Independent status",
      "article": "Art. 54 GDPR – Rules on the establishment of the supervisory authority",
      "content": "Members and staff of supervisory authorities must respect professional secrecy both during and after their term of office regarding confidential information obtained during their duties."
    },
    "controlType": "Organizational",
    "cybercrimeRisk": "A tech giant offers a board member a consulting role and secret shares to fast-track a biometrics project. Because members are forbidden from holding interests in data firms, the conflict is caught, the member is removed, and the project is blacklisted, proving the organizational ban prevents bypassing the law."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE III DE L’AUTORITE NATIONALE DE PROTECTION DES DONNEES A CARACTERE PERSONNEL",
    "articleNumber": "27",
    "page": "16",
    "legalText": "L’autorité nationale est dotée d’un secrétariat exécutif, dirigé par un secrétaire exécutif, assisté dans ses missions par des personnels. Le secrétaire exécutif et les personnels prêtent serment devant la Cour d’Alger et sont astreints au respect des informations dont ils ont eu connaissance dans l’exercice de leurs missions. Les conditions et modalités d’application sont fixées par voie réglementaire.",
    "explanation": "Le secrétariat exécutif, dirigé par un secrétaire exécutif et assisté de personnel, prend un serment garantissant la confidentialité des informations traitées dans le cadre de leurs fonctions. Les modalités d’organisation sont réglementées.",
    "gdprMapping": {
      "chapter": "Chapter 6 – Independent supervisory authorities / Section 1 – Independent status",
      "article": "Art. 54 GDPR – Rules on the establishment of the supervisory authority",
      "content": "Staff of supervisory authorities are bound by professional secrecy obligations both during and after their term regarding confidential information obtained in the course of their duties."
    },
    "controlType": "Organizational",
    "cybercrimeRisk": "An IT auditor considers using insider knowledge from the national authority to help a private data-mining company. Because of the legal oath of secrecy that extends beyond employment, the auditor refrains, proving the organizational requirement enforces long-term confidentiality."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE III DE L’AUTORITE NATIONALE DE PROTECTION DES DONNEES A CARACTERE PERSONNEL",
    "articleNumber": "28",
    "page": "16",
    "legalText": "Il est institué un registre national de protection des données à caractère personnel, tenu par l’autorité nationale, inscrivant les fichiers publics et privés, références légales, déclarations et autorisations, ainsi que les informations permettant l’exercice des droits des personnes. Les fichiers destinés uniquement à la consultation publique sont exemptés, mais l’identité du responsable du traitement doit figurer. Les modalités de tenue sont fixées par voie réglementaire.",
    "explanation": "Un registre national recense les fichiers publics et privés, les références légales, les déclarations et autorisations, et les informations nécessaires aux droits des personnes. Les fichiers destinés uniquement à la consultation publique sont exemptés, mais le responsable doit toujours être identifié.",
    "gdprMapping": {
      "chapter": "Chapter 3 – Rights of the data subject",
      "article": "Art. 30 GDPR – Records of processing activities",
      "content": "Controllers and processors must maintain a record of processing activities, detailing controller/processor details, purposes, categories of data, recipients, transfers, retention periods, and technical/organizational security measures."
    },
    "controlType": "Technical, Organizational, Procedural, Contractual",
    "cybercrimeRisk": "A delivery startup secretly tracks user locations 24/7 without registering. A user checks the National Register, finds no record, and files a complaint. The authority detects the hidden database and shuts it down, proving the register is a transparency tool enforcing accountability."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE III DE L’AUTORITE NATIONALE DE PROTECTION DES DONNEES A CARACTERE PERSONNEL",
    "articleNumber": "28",
    "page": "16",
    "legalText": "Il est institué un registre national de protection des données à caractère personnel, dont la tenue est dévolue à l’autorité nationale, sur lequel sont inscrits : — les fichiers dont sont responsables du traitement les autorités publiques ; — les fichiers dont le traitement est effectué par des personnes privées ; — les références aux lois ou règlements publiés portant création de fichiers publics ; — les déclarations à l’autorité nationale et les autorisations qu’elle délivre ; — les données relatives aux fichiers qui sont nécessaires pour permettre aux personnes concernées d'exercer les droits prévus par la présente loi. Sont dispensés de l'inscription au registre national, les fichiers dont le traitement a pour seul objet la tenue d'un registre qui, en vertu de dispositions législatives ou réglementaires, est destiné à la consultation du public. Toutefois, doit figurer audit registre national, l'identité de la personne responsable du traitement aux fins d'exercice par les personnes concernées des droits prévus par la présente loi. Les conditions et les modalités de la tenue du registre national sont fixées par voie réglementaire.",
    "explanation": "Un registre national recense les fichiers publics et privés, références légales, déclarations et autorisations, ainsi que les informations nécessaires pour que les personnes exercent leurs droits. Les fichiers publics seuls sont exemptés, mais le responsable doit toujours être identifié.",
    "gdprMapping": {
      "chapter": "Chapter 3 – Rights of the data subject",
      "article": "Art. 30 GDPR – Records of processing activities",
      "content": "Controllers and processors must maintain a record of processing activities including controller/processor details, purposes, data categories, recipients, transfers, retention periods, and technical/organizational security measures."
    },
    "controlType": "Technical, Organizational, Procedural, Contractual",
    "cybercrimeRisk": "A delivery startup secretly tracks users’ locations without registering. A user finds no record in the National Register, files a complaint, and the Authority shuts down the hidden database. This proves the register ensures transparency and compliance."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE III DE L’AUTORITE NATIONALE DE PROTECTION DES DONNEES A CARACTERE PERSONNEL",
    "articleNumber": "29",
    "page": "16",
    "legalText": "L’autorité nationale peut fixer par règlements, les conditions et garanties relatives aux droits de la personne concernée dans les domaines inhérents à la liberté d’expression, la santé, l’emploi, la recherche historique, statistique et scientifique, la vidéosurveillance et à l’utilisation des technologies de l’information et de la communication, en coordination avec les secteurs concernés.",
    "explanation": "L’autorité nationale fixe des règles pour protéger les droits des personnes dans des domaines sensibles comme la santé, l’emploi, la recherche, la vidéosurveillance et les technologies de l’information.",
    "gdprMapping": {
      "chapter": "Chapter 9 – Provisions relating to specific processing situations",
      "article": "Art. 91 GDPR – Existing data protection rules of churches and religious associations",
      "content": "Member State-specific rules for sensitive processing may continue if aligned with GDPR; supervised by an independent authority."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "A medical lab uses patient samples for research without anonymization. The authority applies its procedural rule for scientific research, shuts down the database, proving that national rules enforce data protection even for scientific studies."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE III DE L’AUTORITE NATIONALE DE PROTECTION DES DONNEES A CARACTERE PERSONNEL",
    "articleNumber": "30",
    "page": "16",
    "legalText": "L’autorité nationale peut décider de la sécurisation de la transmission notamment par le cryptage, dans le cas où la circulation en réseau des données à caractère personnel peut comporter un risque pour les droits, les libertés et les garanties des personnes concernées.",
    "explanation": "L’autorité nationale peut imposer la sécurisation des données, par exemple par cryptage, si leur transmission en réseau présente un risque pour les droits et libertés des personnes.",
    "gdprMapping": {
      "chapter": "Chapter 4 – Controller and processor / Section 2 – Security of personal data",
      "article": "Art. 32 GDPR – Security of processing",
      "content": "Controllers and processors must implement appropriate technical and organisational measures to ensure security, including encryption, integrity, availability, and regular testing."
    },
    "controlType": "Technical, Organizational, Procedural, Contractual",
    "cybercrimeRisk": "An apartment rental agency sends tenant bank details over an insecure network. The authority requires encryption; ignoring it leads to shutdown. This proves the power to enforce encryption protects personal data."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE III DE L’AUTORITE NATIONALE DE PROTECTION DES DONNEES A CARACTERE PERSONNEL",
    "articleNumber": "31",
    "page": "16",
    "legalText": "Le statut des personnels de l’autorité nationale est fixé par un texte spécial.",
    "explanation": "Le statut des personnels de l’autorité nationale est défini par une réglementation spécifique afin d'assurer leur indépendance et leur protection contre toute influence externe.",
    "gdprMapping": {
      "chapter": "Chapter 6 – Independent supervisory authorities",
      "article": "Art. 52 GDPR – Independence",
      "content": "(a) Each supervisory authority shall act with complete independence in performing its tasks and exercising its powers. (b) Members shall remain free from external influence and not take instructions. (c) Members must refrain from incompatible actions. (d) Each Member State shall ensure resources, premises, infrastructure for effective performance. (e) Supervisory authority chooses its own staff. (f) Authority has financial control that does not affect independence."
    },
    "controlType": "Organizational",
    "cybercrimeRisk": "During an investigation of a state-owned telecom, temporary civil servants dependent on the overseeing ministry face reassignment and pressure. Investigations collapse despite the law being formally applicable, showing why a protected legal status for staff is critical for independence."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE IV DROITS DE LA PERSONNE CONCERNEE Chapitre 1er Du droit à l’information",
    "articleNumber": "32",
    "page": "16",
    "legalText": "Toute personne sollicitée pour la collecte de ses données à caractère personnel doit être informée expressément et non équivoque par le responsable du traitement ou son représentant des éléments suivants : identité, finalités, destinataires, obligations, droits et transferts éventuels. Exceptions si la personne en a déjà connaissance ou si les données circulent sur des réseaux ouverts sans sécurité.",
    "explanation": "La personne dont les données sont collectées doit être clairement informée du responsable, de l’usage des données, des destinataires, de ses droits et des transferts éventuels, sauf si elle le sait déjà ou si les données circulent sur des réseaux ouverts sans sécurité.",
    "gdprMapping": {
      "chapter": "Chapter 3 – Rights of the data subject",
      "article": "Art. 13 GDPR – Information to be provided where personal data are collected from the data subject",
      "content": "Controllers must provide the data subject with identity and contact of controller, purposes, legal basis, recipients, transfers, storage period, rights including access, rectification, erasure, objection, and automated decision-making."
    },
    "controlType": "Procedural, Organizational",
    "cybercrimeRisk": "A health app collects identity, health, and geolocation data but only displays a vague consent message. Users are uninformed about the controller, rights, or data transfers, violating transparency requirements under both Algerian law and GDPR Article 13."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE IV DROITS DE LA PERSONNE CONCERNEE Chapitre 1er Du droit à l’information",
    "articleNumber": "33",
    "page": "16-17",
    "legalText": "L’obligation d’information ne s’applique pas : a) lorsque informer la personne est impossible (statistique, historique, scientifique), b) si le traitement est prévu par la loi, c) si le traitement a des fins exclusivement journalistiques, artistiques ou littéraires. Dans le cas de l’(a), le responsable doit notifier l’autorité nationale et expliquer l’impossibilité.",
    "explanation": "L’obligation d’informer la personne concernée ne s’applique pas si elle est impossible, prévue par la loi, ou à des fins journalistiques, artistiques ou littéraires. Dans le premier cas, la notification à l’autorité est obligatoire.",
    "gdprMapping": {
      "chapter": "Chapter 3 – Rights of the data subject",
      "article": "Art. 14 GDPR – Information to be provided where personal data have not been obtained from the data subject",
      "content": "Exemptions to the information obligation apply when providing information is impossible, would require disproportionate effort, or is mandated/confidential under Union or Member State law."
    },
    "controlType": "Organizational",
    "cybercrimeRisk": "A national statistics office uses old hospital records for research. Individuals cannot be contacted, so informing them is impossible. The law allows notification to the authority instead, illustrating proper handling of large-scale historical data."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE IV DROITS DE LA PERSONNE CONCERNEE Chapitre 2 Du droit d’accès",
    "articleNumber": "34",
    "page": "17",
    "legalText": "La personne concernée a le droit d’obtenir du responsable du traitement : confirmation que ses données sont traitées ou non, finalités, types de données, destinataires, communication intelligible de ses données et leur origine. Le responsable peut demander des délais et s’opposer aux demandes manifestement abusives, la charge de la preuve lui incombant.",
    "explanation": "La personne a le droit d’obtenir la confirmation du traitement de ses données, leur finalité, destinataires, et une copie compréhensible. Le responsable peut demander des délais ou refuser les demandes manifestement abusives.",
    "gdprMapping": {
      "chapter": "Chapter 3 – Rights of the data subject",
      "article": "Art. 15 GDPR – Right of access by the data subject",
      "content": "Data subjects can obtain confirmation of processing, access to personal data, purposes, recipients, storage period, rectification, erasure, restriction, objection, data portability, and automated decision-making. Controllers must provide copies, with limited fees for additional copies."
    },
    "controlType": "Procedural, Technical",
    "cybercrimeRisk": "An e-commerce platform ignores a user’s access request, provides vague information, and later blocks the account. This violates Algerian law and GDPR Article 15, showing the importance of timely, transparent access to personal data."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE IV DROITS DE LA PERSONNE CONCERNEE Chapitre 3 Du droit de rectification",
    "articleNumber": "35",
    "page": "17",
    "legalText": "La personne concernée a le droit d’obtenir gratuitement du responsable du traitement : a) rectification, effacement ou verrouillage des données inexactes ou illégales, avec notification aux tiers concernés ; b) les héritiers peuvent exercer ces droits. Si refus ou absence de réponse, la personne peut saisir l’autorité nationale.",
    "explanation": "La personne peut obtenir gratuitement la correction, suppression ou verrouillage des données inexactes ou illégales, informer les tiers et saisir l’autorité nationale si nécessaire. Les héritiers peuvent aussi exercer ces droits.",
    "gdprMapping": {
      "chapter": "Chapter 3 – Rights of the data subject",
      "article": "Art. 16 GDPR – Right to rectification",
      "content": "The data subject has the right to obtain rectification of inaccurate or incomplete personal data without undue delay. Controllers must correct, complete, or update data and notify third parties if applicable."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "A hospital ignores a patient’s request to correct outdated allergy data. Incorrect data is shared with a pharmacy network, potentially causing harm. Algerian law and GDPR Article 16 empower the patient and the authority to enforce corrections and notifications."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE IV DROITS DE LA PERSONNE CONCERNEE Chapitre 4 Du droit d’opposition",
    "articleNumber": "36",
    "page": "17",
    "legalText": "La personne concernée peut s’opposer pour des motifs légitimes au traitement de ses données personnelles ou à leur utilisation à des fins de prospection commerciale. Cette opposition ne s’applique pas si le traitement est obligatoire ou expressément autorisé par la loi.",
    "explanation": "La personne peut s’opposer au traitement de ses données pour motifs légitimes ou à des fins de prospection commerciale, sauf si le traitement est légalement obligatoire.",
    "gdprMapping": {
      "chapter": "Chapter 3 – Rights of the data subject, Section 4 – Right to object",
      "article": "Art. 21 GDPR – Right to object",
      "content": "Data subjects can object at any time to processing based on their particular situation or for direct marketing. Controllers must stop processing unless overriding legitimate grounds exist. Exceptions apply for legal obligations or public interest."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "A newsletter platform continues sending marketing emails after a user objects. Algerian law and GDPR Article 21 require immediate cessation unless a legal obligation applies, demonstrating the enforcement of the right to object."
  },
  {
    lawNumber: "18-07",
    chapter: "TITRE IV – DROITS DE LA PERSONNE CONCERNEE / Chapitre 5 – Interdiction de la prospection directe",
    articleNumber: "37",
    page: "17",
    legalText: "Est interdite la prospection directe au moyen d’un automate d’appel, d’un télécopieur ou d’un courrier électronique ou d’un moyen employant une technologie de même nature qui utilise, sous quelque forme que ce soit, les coordonnées d’une personne physique qui n’a pas exprimé son consentement préalable. Toutefois, la prospection directe par courrier électronique est autorisée si les coordonnées ont été recueillies directement auprès de la personne à l’occasion d’une vente ou d’une prestation similaire, si une possibilité claire et gratuite d’opposition est offerte. Il est interdit de dissimuler l’identité de l’émetteur ou d’utiliser un objet trompeur.",
    explanation: "Direct marketing using automated calls, fax, email or similar technologies is prohibited without prior consent. Limited exceptions exist for emails collected during a sale, provided that the person can easily object. The sender’s identity must be clear and the message must not be misleading.",
    gdprMapping: {
      chapter: "Chapter 3 – Rights of the data subject",
      article: "Art. 21 GDPR – Right to object",
      content: "The data subject shall have the right to object at any time to processing of personal data for direct marketing purposes."
    },
    controlType: "Procedural, Contractual",
    cybercrimeRisk: "An online electronics retailer collects a customer’s email address when a laptop is purchased to send invoices and delivery updates. A few days later, the company starts sending automated promotional emails about unrelated services without consent, without a clear unsubscribe option, and with misleading subject lines. This is a direct marketing violation caused by unlawful reuse of personal contact data."
  },

  {
    lawNumber: "18-07",
    chapter: "TITRE V – DES OBLIGATIONS DU RESPONSABLE DU TRAITEMENT / Chapitre 1er – Confidentialité et sécurité",
    articleNumber: "38",
    page: "17–18",
    legalText: "Le responsable du traitement doit mettre en œuvre les mesures techniques et organisationnelles appropriées pour protéger les données à caractère personnel contre la destruction, la perte, l’altération, la diffusion ou l’accès non autorisés.",
    explanation: "The data controller must implement technical and organisational measures to protect personal data against loss, destruction, alteration, unauthorised access or disclosure, ensuring a security level appropriate to the risks.",
    gdprMapping: {
      chapter: "Chapter 4 – Controller and processor",
      article: "Art. 32 GDPR – Security of processing",
      content: "The controller and the processor shall implement appropriate technical and organisational measures to ensure a level of security appropriate to the risk."
    },
    controlType: "Technical, Organizational, Procedural",
    cybercrimeRisk: "A healthcare appointment platform stores patient data on an online server without encryption and with weak access controls. An attacker gains access using a simple password attack and downloads medical records. This incident shows the consequences of failing to apply adequate security measures for sensitive personal data."
  },

  {
    lawNumber: "18-07",
    chapter: "TITRE V – DES OBLIGATIONS DU RESPONSABLE DU TRAITEMENT / Chapitre 1er – Confidentialité et sécurité",
    articleNumber: "39",
    page: "18",
    legalText: "Lorsque le traitement est effectué pour le compte du responsable du traitement, celui-ci doit choisir un sous-traitant offrant des garanties suffisantes et encadrer le traitement par un contrat écrit précisant les obligations de sécurité et les instructions.",
    explanation: "The controller must select a reliable processor, ensure adequate security guarantees, and formalise the relationship through a written contract stating that the processor acts only on the controller’s instructions.",
    gdprMapping: {
      chapter: "Chapter 4 – Controller and processor",
      article: "Art. 28 GDPR – Processor",
      content: "Processing by a processor shall be governed by a contract or other legal act that sets out the obligations and responsibilities regarding data protection."
    },
    controlType: "Organizational, Contractual, Technical",
    cybercrimeRisk: "A university hires an external IT company to host its student database without checking its security practices and without signing a data processing agreement. The provider later reuses student data and allows unauthorised subcontractors access. This incident results from poor processor selection and lack of contractual safeguards."
  },

  {
    lawNumber: "18-07",
    chapter: "TITRE V – DES OBLIGATIONS DU RESPONSABLE DU TRAITEMENT / Chapitre 1er – Confidentialité et sécurité",
    articleNumber: "40",
    page: "18",
    legalText: "Le responsable du traitement et toute personne ayant eu connaissance de données à caractère personnel sont tenus au respect du secret professionnel, même après la cessation de leurs fonctions.",
    explanation: "Anyone who has access to personal data must respect professional secrecy, including after leaving their position, under penalty of sanctions.",
    gdprMapping: {
      chapter: "Chapter 2 – Principles",
      article: "Art. 5(1)(f) GDPR – Integrity and confidentiality",
      content: "Personal data shall be processed in a manner that ensures appropriate security, including protection against unauthorised disclosure."
    },
    controlType: "Organizational",
    cybercrimeRisk: "A doctor leaves a private hospital and later shares former patients’ medical details with a pharmaceutical company. This breach occurs despite the end of employment and violates the ongoing duty of professional secrecy over personal data."
  },
    {
    "lawNumber": "18-07",
    "chapter": "TITRE V – DES OBLIGATIONS DU RESPONSABLE DU TRAITEMENT / Chapitre 1er – Confidentialité et sécurité",
    "articleNumber": "41",
    "page": "18",
    "legalText": "Toute personne agissant sous l’autorité du responsable du traitement ou de celle du sous-traitant, qui accède à des données à caractère personnel ne peut les traiter que sur instruction du responsable du traitement, sauf en cas d’exécution d’une obligation légale.",
    "explanation": "Toute personne travaillant pour le responsable du traitement ou pour un sous-traitant ne peut utiliser les données personnelles que selon les instructions reçues, sauf si la loi l’exige autrement.",
    "gdprMapping": {
      "chapter": "Chapter 4 – Controller and processor / Section 1 - General obligations",
      "article": "Art. 29 GDPR – Processing under the authority of the controller or processor",
      "content": "The processor and any person acting under the authority of the controller or of the processor, who has access to personal data, shall not process those data except on instructions from the controller, unless required to do so by Union or Member State law."
    },
    "controlType": "Organizational, Contractual",
    "cybercrimeRisk": "A payroll outsourcing company manages employee salary data for multiple clients. One junior staff member accesses employee bank account information and uses it to make personal investments without authorization. This constitutes a data protection incident, as staff are only allowed to process personal data according to the controller’s instructions."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE V – DES OBLIGATIONS DU RESPONSABLE DU TRAITEMENT / Chapitre 2 – Traitement lié à la certification et à la signature électroniques",
    "articleNumber": "42",
    "page": "18",
    "legalText": "Sauf consentement exprès de la personne concernée, les données à caractère personnel recueillies par les prestataires de services de certification électronique pour les besoins de la délivrance et de la conservation des certificats liés aux signatures électroniques doivent l'être directement auprès de la personne concernée et ne peuvent être traitées que pour les fins en vue desquelles elles ont été recueillies.",
    "explanation": "Les prestataires de certification électronique ne peuvent utiliser les données personnelles qu’avec le consentement de la personne et seulement pour les certificats de signature électronique.",
    "gdprMapping": {
      "chapter": "Chapter 2 – Principles",
      "article": "Art. 5 GDPR – Principles relating to processing of personal data 1.(b)",
      "content": "1. (b) collected for specified, explicit and legitimate purposes and not further processed in a manner that is incompatible with those purposes; further processing for archiving purposes in the public interest, scientific or historical research purposes or statistical purposes shall, in accordance with Article 89(1), not be considered to be incompatible with the initial purposes (‘purpose limitation’)."
    },
    "controlType": "Technical, Organizational, Contractual",
    "cybercrimeRisk": "An Algerian company providing electronic signature services collects users’ personal information, such as ID numbers and email addresses, to issue digital certificates. Later, the company shares these details with marketing partners without asking users for permission. This is a data protection incident, because the personal data was collected for issuing certificates and cannot be used for other purposes without the person’s explicit consent."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE V – DES OBLIGATIONS DU RESPONSABLE DU TRAITEMENT / Chapitre 3 – Communications électroniques",
    "articleNumber": "43",
    "page": "18",
    "legalText": "Lorsque le traitement des données à caractère personnel sur les réseaux de communications électroniques ouverts au public, entraîne la destruction, la perte, l'altération, la divulgation ou l'accès non autorisé à ces données, le fournisseur de services avertit, sans délai, l’autorité nationale et la personne concernée lorsque cette violation peut porter atteinte à sa vie privée. La notification d'une violation des données à caractère personnel à l'intéressé n'est toutefois pas nécessaire si l’autorité nationale constate que des mesures de protection appropriées des données ont été mises en œuvre par le fournisseur. Chaque fournisseur de services tient à jour un inventaire des violations de données à caractère personnel et des mesures prises pour y remédier.",
    "explanation": "Lorsqu’une violation de données personnelles se produit sur les réseaux publics, le fournisseur de services doit immédiatement informer l’autorité nationale et la personne concernée si sa vie privée est menacée, sauf si des protections appropriées ont été mises en place. Il doit aussi tenir un inventaire des violations et des mesures correctives.",
    "gdprMapping": {
      "chapter": "Chapter 4 – Controller and processor / Section 2 – Security of personal data",
      "article": "Notification of a personal data breach to the supervisory authority",
      "content": "1. In the case of a personal data breach, the controller shall without undue delay and, where feasible, not later than 72 hours after having become aware of it, notify the personal data breach to the supervisory authority competent in accordance with Article 55, unless the personal data breach is unlikely to result in a risk to the rights and freedoms of natural persons. 2. The processor shall notify the controller without undue delay after becoming aware of a personal data breach. 3. The notification shall at least describe the nature, consequences and remedial measures of the breach. 4. Information may be provided in phases if needed. 5. The controller shall document the breach, its effects, and remedial actions."
    },
    "controlType": "Organizational, Technical, Procedural",
    "cybercrimeRisk": "An Algerian internet service provider experiences a cyberattack that exposes customer email addresses and passwords. The company quickly informs the national data protection authority and the affected customers, because the breach could put their privacy at risk. The company also keeps a record of the incident and the steps taken to fix it. This incident demonstrates proper handling of a data breach in compliance with Algerian law."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 2 – Des règles de procédure",
    "articleNumber": "50",
    "page": "19",
    "legalText": "Outre les officiers et les agents de police judiciaire, sont habilités, sous le contrôle du procureur de la République, à procéder à la recherche et à la constatation des infractions prévues par la présente loi, les autres agents de contrôle auxquels l’autorité nationale fait recours.",
    "explanation": "En plus des officiers et agents de police judiciaire, d’autres agents de contrôle peuvent, sous la supervision du procureur de la République, rechercher et constater les infractions prévues par cette loi lorsqu’ils sont désignés par l’autorité nationale.",
    "gdprMapping": {
      "chapter": "Chapter 6 – Independent supervisory authorities",
      "article": "Art. 58 GDPR – Powers",
      "content": "Each Member State shall provide by law that its supervisory authority shall have the power to bring infringements of this Regulation to the attention of the judicial authorities and where appropriate, to commence or engage otherwise in legal proceedings, in order to enforce the provisions of this Regulation."
    },
    "controlType": "Organizational, Procedural",
    "cybercrimeRisk": "A mobile payment company is suspected of illegally sharing user transaction data. Instead of police officers, specialized inspection agents appointed by the national data protection authority are sent to investigate, under the supervision of the public prosecutor. These agents examine company records and officially document the violations."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 2 – Des règles de procédure",
    "articleNumber": "51",
    "page": "19",
    "legalText": "Les infractions aux dispositions de la présente loi sont constatées par des procès-verbaux. Ces derniers doivent être transmis sans délai, au procureur de la République territorialement compétent.",
    "explanation": "Les infractions à cette loi sont consignées dans des procès-verbaux, qui doivent être transmis immédiatement au procureur de la République compétent.",
    "gdprMapping": {
      "chapter": "Chapter 9 – Provisions relating to specific processing situations",
      "article": "Art. 85 GDPR – Processing and freedom of expression and information",
      "content": "Member States shall by law reconcile the right to the protection of personal data pursuant to this Regulation with the right to freedom of expression and information, including processing for journalistic purposes and the purposes of academic, artistic or literary expression."
    },
    "controlType": "Procedural, Organizational",
    "cybercrimeRisk": "During an inspection, the national data protection authority discovers that an Algerian company is illegally selling customer personal data. The inspectors write an official report describing the violations and immediately send it to the territorially competent public prosecutor."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 2 – Des règles de procédure",
    "articleNumber": "52",
    "page": "19",
    "legalText": "Le titulaire d’un droit au titre de la présente loi, qui prétend être lésé par son atteinte, peut demander à la juridiction compétente toutes mesures conservatoires tendant à faire cesser cet acte ou à l’octroi d’une réparation.",
    "explanation": "Toute personne qui estime que ses droits prévus par cette loi sont violés peut demander à la juridiction compétente de faire arrêter l’acte ou d’obtenir réparation.",
    "gdprMapping": {
      "chapter": "Chapter 8 – Remedies, liability and penalties",
      "article": "Art. 79 GDPR – Right to an effective judicial remedy against a controller or processor",
      "content": "Each data subject shall have the right to an effective judicial remedy where he or she considers that his or her rights under this Regulation have been infringed as a result of the processing of his or her personal data in non-compliance with this Regulation."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "A user discovers that an Algerian company is publishing his personal information on its website without permission. Feeling harmed, he goes to the competent court and asks for urgent measures to stop the publication and for compensation for the damage caused."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 2 – Des règles de procédure",
    "articleNumber": "53",
    "page": "19",
    "legalText": "Les juridictions algériennes sont compétentes pour connaître des infractions prévues par la présente loi, commises hors du territoire de la République, par un algérien, une personne étrangère ayant son domicile en Algérie ou une personne morale de droit algérien. Elles sont également compétentes pour connaître des infractions prévues par la présente loi, conformément aux règles de compétence prévues par l’article 588 du code de procédure pénale.",
    "explanation": "Les tribunaux algériens peuvent juger les infractions prévues par cette loi commises à l’étranger par un Algérien, une personne étrangère domiciliée en Algérie ou une entreprise algérienne. Ils sont également compétents selon les règles de l’article 588 du code de procédure pénale.",
    "gdprMapping": {
      "chapter": "Chapter 1 – General provisions",
      "article": "Art. 3 GDPR – Territorial scope",
      "content": "This Regulation applies to the processing of personal data in the context of the activities of an establishment of a controller or a processor in the Union, regardless of whether the processing takes place in the Union or not."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An Algerian tech company operates customer support services from a foreign country and processes personal data there. Even though the data processing happens outside Algeria, the company is registered in Algeria and controlled by Algerian management. When a data protection violation occurs, Algerian courts declare themselves competent to hear the case."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "54",
    "page": "19",
    "legalText": "Sans préjudice des peines plus graves prévues par la législation en vigueur, est punie d’un emprisonnement de deux (2) ans à cinq (5) ans et d’une amende de 200.000 DA à 500.000 DA, la violation des dispositions de l’article 2 de la présente loi.",
    "explanation": "La violation des dispositions de l’article 2 de cette loi est punie, sans préjudice des peines plus graves prévues par la loi, de deux à cinq ans de prison et d’une amende de 200 000 à 500 000 DA.",
    "gdprMapping": {
      "chapter": "Chapter 8 – Remedies, liability and penalties",
      "article": "Art. 82 GDPR – Right to compensation and liability",
      "content": "Any person who has suffered material or non-material damage as a result of an infringement of this Regulation shall have the right to receive compensation from the controller or processor for the damage suffered."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An Algerian e-commerce company asks customers for personal information, like ID numbers, phone numbers, and addresses, but does not get their consent and uses the data for marketing unrelated products. After an investigation, the national data protection authority charges the company for violating the main principles of Law 18-07. As a result, the CEO is sentenced to 3 years in prison and the company pays a 300,000 DA fine."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "55",
    "page": "19",
    "legalText": "Quiconque procède à un traitement de données à caractère personnel, en violation des dispositions de l’article 7 de la présente loi, est puni d’un emprisonnement d’un (1) an à trois (3) ans et d’une amende de 100.000 DA à 300.000 DA. Est puni des mêmes peines quiconque procède à un traitement de données à caractère personnel malgré l'opposition de la personne concernée, lorsque ce traitement répond à des fins notamment, de prospection commerciale, ou lorsque cette opposition est fondée sur des motifs légitimes.",
    "explanation": "Toute personne qui traite des données personnelles en violation de l’article 7 de cette loi risque un emprisonnement d’un à trois ans et une amende de 100 000 à 300 000 DA. Les mêmes peines s’appliquent à ceux qui traitent des données malgré l’opposition de la personne concernée, notamment à des fins de prospection commerciale ou pour des motifs légitimes.",
    "gdprMapping": {
      "chapter": "Chapter 3 – Rights of the data subject",
      "article": "Art. 21 GDPR – Right to object",
      "content": "The data subject shall have the right to object, at any time, to processing of personal data concerning him or her for direct marketing purposes, which includes profiling. The controller shall stop processing unless compelling legitimate grounds override the interests of the data subject."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An Algerian marketing company collects personal data from customers without asking for their consent and continues sending promotional emails even after some customers clearly object. The authorities investigate and sentence the CEO to 2 years in prison and impose a 200,000 DA fine."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "56",
    "page": "19",
    "legalText": "Est puni d’un emprisonnement de deux (2) ans à cinq (5) ans et d’une amende de 200.000 DA à 500.000 DA, quiconque procède ou fait procéder à des traitements de données à caractère personnel sans respect des conditions prévues par l’article 12 de la présente loi. Est puni des mêmes peines, toute personne ayant fait de fausses déclarations ou qui a continué son activité de traitement de données malgré le retrait du récépissé de la déclaration ou du retrait de l’autorisation.",
    "explanation": "Toute personne qui traite des données personnelles sans respecter les conditions de l’article 12 risque deux à cinq ans de prison et une amende de 200 000 à 500 000 DA. Les mêmes peines s’appliquent à ceux qui font de fausses déclarations ou poursuivent leur activité malgré le retrait du récépissé ou de l’autorisation.",
    "gdprMapping": {
      "chapter": "Chapter 2 – Principles",
      "article": "Art. 5 GDPR – Principles relating to processing of personal data",
      "content": "Personal data shall be processed lawfully, fairly and in a transparent manner in relation to the data subject (‘lawfulness, fairness and transparency’);"
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An Algerian company collects personal data from users but never submits the required declaration to the national data protection authority. Even after the authority withdraws its authorization, the company continues processing customer data. When discovered, the CEO is sentenced to 3 years in prison and fined 300,000 DA."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "57",
    "page": "19",
    "legalText": "Est puni d’un emprisonnement de deux (2) ans à cinq (5) ans et d’une amende de 200.000 DA à 500.000 DA, quiconque procède, sans le consentement exprès de la personne concernée et hors les cas prévus par la présente loi, aux traitements des données sensibles.",
    "explanation": "Toute personne qui traite des données sensibles sans le consentement explicite de la personne concernée et en dehors des cas prévus par la loi risque deux à cinq ans de prison et une amende de 200 000 à 500 000 DA.",
    "gdprMapping": {
      "chapter": "Chapter 2 – Principles",
      "article": "Art. 9 GDPR – Processing of special categories of personal data",
      "content": "Processing of personal data revealing racial or ethnic origin, political opinions, religious or philosophical beliefs, or trade union membership, and the processing of genetic data, biometric data for the purpose of uniquely identifying a natural person, data concerning health or data concerning a natural person’s sex life or sexual orientation shall be prohibited, except under specific legal exemptions or explicit consent."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An Algerian health-tech company collects patients’ medical histories and religious information without getting their explicit consent and uses it for marketing purposes. The authorities discover this violation, and the CEO is sentenced to 4 years in prison and fined 400,000 DA."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "58",
    "page": "19",
    "legalText": "Est puni d’un emprisonnement de six (6) mois à un (1) an et d’une amende de 60.000 DA à 100.000 DA ou de l’une de ces deux peines seulement, quiconque met en œuvre un traitement des données ou utilise celles-ci à des fins autres que celles pour lesquelles elles ont été déclarées ou autorisées.",
    "explanation": "Toute personne qui utilise des données personnelles à des fins autres que celles pour lesquelles elles ont été déclarées ou autorisées risque six mois à un an de prison et une amende de 60 000 à 100 000 DA, ou l’une de ces deux peines.",
    "gdprMapping": {
      "chapter": "Chapter 2 – Principles",
      "article": "Art. 5 GDPR – Principles relating to processing of personal data",
      "content": "Personal data shall be collected for specified, explicit and legitimate purposes and not further processed in a manner that is incompatible with those purposes (‘purpose limitation’)."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An Algerian marketing company collects customer emails to send order confirmations, but later uses the same emails to send unrelated advertising campaigns without authorization. The authorities find this violation, and the CEO is sentenced to 8 months in prison and fined 80,000 DA."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "59",
    "page": "19",
    "legalText": "Est puni d’un emprisonnement d’un (1) an à trois (3) ans et d’une amende de 100.000 DA à 300.000 DA, quiconque collecte des données à caractère personnel par un moyen frauduleux, déloyal ou illicite",
    "explanation": "Toute personne qui collecte des données personnelles par des moyens frauduleux, déloyaux ou illégaux risque un à trois ans de prison et une amende de 100 000 à 300 000 DA.",
    "gdprMapping": {
      "chapter": "Chapter 2 – Principles",
      "article": "Art. 5 GDPR – Principles relating to processing of personal data",
      "content": "Personal data shall be processed lawfully, fairly and in a transparent manner in relation to the data subject (‘lawfulness, fairness and transparency’)."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An Algerian startup advertises a “free smartphone giveaway” online and asks visitors to submit their full name, phone number, and ID number to participate. Once the data is collected, the company secretly sells it to marketing firms without people’s knowledge. The national data protection authority investigates, and the CEO is sentenced to 2 years in prison and fined 200,000 DA."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "60",
    "page": "20",
    "legalText": "Est puni d’un emprisonnement de deux (2) ans à cinq (5) ans et d’une amende de 200.000 DA à 500.000 DA, quiconque laisse accéder des personnes non habilitées aux données à caractère personnel",
    "explanation": "Toute personne qui permet à des personnes non autorisées d’accéder à des données personnelles risque deux à cinq ans de prison et une amende de 200 000 à 500 000 DA.",
    "gdprMapping": {
      "chapter": "Chapter 4 – Controller and processor",
      "article": "Art. 32 GDPR – Security of processing",
      "content": "The controller and the processor shall implement appropriate technical and organisational measures to ensure a level of security appropriate to the risk, including pseudonymisation, encryption, ensuring confidentiality, integrity, availability, resilience, and ability to restore access to personal data."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An Algerian insurance company stores customer personal data in a shared office. One employee leaves the database password on a sticky note at their desk. A cleaning staff member, who is not authorized, accesses the customer data. When the breach is discovered, the manager responsible is sentenced to 3 years in prison and fined 300,000 DA."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "61",
    "page": "20",
    "legalText": "Est puni d’un emprisonnement de six (6) mois à (2) ans et d’une amende de 60.000 DA à 200.000 DA ou de l’une de ces deux peines seulement, quiconque entrave l'action de l’autorité nationale : 1° en s'opposant à l’exercice de vérifications sur place ; 2° en refusant de communiquer à ses membres ou aux agents mis à sa disposition, les renseignements et documents utiles à la mission qui leur est confiée par l’autorité nationale ou en dissimulant lesdits documents ou renseignements, ou en les faisant disparaître ; 3° en communiquant des informations qui ne sont pas conformes au contenu des enregistrements au moment où la demande a été formulée ou qui ne les présentent pas sous une forme directe et intelligible.",
    "explanation": "Toute personne qui entrave l’action de l’autorité nationale risque six mois à deux ans de prison et une amende de 60 000 à 200 000 DA, ou l’une de ces peines. Cela inclut s’opposer aux vérifications sur place, refuser de fournir ou cacher des documents ou informations utiles, ou fournir des informations inexactes ou difficiles à comprendre.",
    "gdprMapping": {
      "chapter": "Chapter 6 – Independent supervisory authorities",
      "article": "Art. 58 GDPR – Powers",
      "content": "Each supervisory authority shall have investigative powers including ordering controllers/processors to provide information, conducting audits, reviewing certifications, obtaining access to personal data and premises, and notifying alleged infringements."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An Algerian e-commerce company is under investigation for illegally sharing customer data. When inspectors arrive, the company manager refuses to let them access the office, hides some internal records, and gives false reports about the data. The authorities discover this obstruction, and the manager is sentenced to 1 year in prison and fined 100,000 DA."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "62",
    "page": "20",
    "legalText": "Sans préjudice des dispositions pénales dont l'application serait justifiée par la nature des informations en cause, le fait, pour une personne mentionnée aux articles 23 et 27 de la présente loi, de révéler une information protégée au titre de la présente loi, est puni des peines prévues par l'article 301 du code pénal.",
    "explanation": "Toute personne visée aux articles 23 et 27 qui révèle une information protégée par cette loi risque les peines prévues par l’article 301 du code pénal, sans préjudice des autres sanctions pénales justifiées par la nature des informations.",
    "gdprMapping": {
      "chapter": "Chapter 4 – Controller and processor",
      "article": "Art. 32 GDPR – Security of processing",
      "content": "The controller and the processor shall implement appropriate technical and organisational measures to ensure a level of security appropriate to the risk, including pseudonymisation, encryption, ensuring confidentiality, integrity, availability, resilience, and ability to restore access to personal data."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An Algerian bank employee has access to clients’ personal financial information. Without authorization, the employee shares a client’s bank details with a third party. When discovered, the employee is prosecuted and faces penalties under the national penal code."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "63",
    "page": "20",
    "legalText": "Quiconque accède, sans y être habilité, au registre national prévu à l’article 28 de la présente loi, est puni d’un emprisonnement d’un (1) an à trois (3) ans et d’une amende de 100.000 DA à 300.000 DA ou de l’une de ces deux peines seulement.",
    "explanation": "Toute personne qui accède au registre national prévu à l’article 28 sans y être autorisée risque un à trois ans de prison et une amende de 100 000 à 300 000 DA, ou l’une de ces deux peines.",
    "gdprMapping": {
      "chapter": "Chapter 4 – Controller and processor",
      "article": "Art. 33 GDPR – Notification of a personal data breach to the supervisory authority",
      "content": "In the case of a personal data breach, the controller shall without undue delay, and where feasible not later than 72 hours, notify the personal data breach to the supervisory authority. The processor shall notify the controller without undue delay. Notifications should describe the nature, consequences, and remedial measures related to the breach, and documentation should enable verification of compliance."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "A junior staff member at the Algerian national ID office logs into the central citizens’ register and views records unrelated to their work. The breach is discovered, and the employee is sentenced to 1.5 years in prison and fined 150,000 DA."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "64",
    "page": "20",
    "legalText": "Est puni d’un emprisonnement de deux (2) mois à deux (2) ans et d’une amende de 20.000 DA à 200.000 DA ou de l’une de ces deux peines seulement, tout responsable de traitement qui refuse, sans motif légitime, les droits d’information, d’accès, de rectification ou d’opposition prévus aux articles 32, 34, 35 et 36 de la présente loi.",
    "explanation": "Tout responsable de traitement qui refuse, sans raison valable, de respecter les droits d’information, d’accès, de rectification ou d’opposition prévus par les articles 32, 34, 35 et 36 risque deux mois à deux ans de prison et une amende de 20 000 à 200 000 DA, ou l’une de ces deux peines.",
    "gdprMapping": {
      "chapter": "Chapter 3 – Rights of the data subject",
      "article": "Art. 15 GDPR – Right of access by the data subject",
      "content": "The data subject shall have the right to obtain from the controller confirmation of whether personal data are being processed and, if so, access to it, including purposes, categories, recipients, retention period, rights to rectification, erasure, restriction, objection, and safeguards for transfers to third countries."
    },
    "controlType": "Procedural, Organizational",
    "cybercrimeRisk": "An Algerian online retailer receives several customer requests to see, correct, or delete their personal data. The company ignores the requests without any valid reason. After an investigation, the manager is sentenced to 1 year in prison and fined 100,000 DA."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "65",
    "page": "20",
    "legalText": "Sans préjudice des peines plus graves prévues par la législation en vigueur, toute violation, par le responsable du traitement, des obligations prescrites aux articles 38 et 39 de la présente loi, est punie d’une amende de 200.000 DA à 500.000 DA. Est puni des mêmes peines quiconque conserve des données à caractère personnel au-delà de la durée prévue par la législation en vigueur ou de celle prévue dans la déclaration ou l’autorisation.",
    "explanation": "Tout responsable de traitement qui ne respecte pas les obligations des articles 38 et 39 risque une amende de 200 000 à 500 000 DA. Les mêmes peines s’appliquent à ceux qui gardent des données personnelles plus longtemps que permis par la loi, la déclaration ou l’autorisation.",
    "gdprMapping": {
      "chapter": "Chapter 2 – Principles",
      "article": "Art. 5 GDPR – Principles relating to processing of personal data",
      "content": "Personal data shall be kept in a form which permits identification for no longer than necessary (‘storage limitation’). Longer storage is allowed only for archiving, scientific, historical, or statistical purposes with proper safeguards."
    },
    "controlType": "Procedural, Organizational",
    "cybercrimeRisk": "An Algerian telecom company keeps customer call records and personal details for 10 years, even though the law and their authorization only allow 3 years. When the authorities discover this, the company is fined 300,000 DA."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "66",
    "page": "20",
    "legalText": "Le fait pour un fournisseur de services de ne pas procéder à la notification d'une violation de données à caractère personnel à l’autorité nationale ou à l'intéressé, en méconnaissance des dispositions de l’article 43 de la présente loi, est puni d’un emprisonnement d’un (1) an à trois (3) ans et d’une amende de 100.000 DA à 300.000 DA ou de l’une de ces deux peines seulement.",
    "explanation": "Tout fournisseur de services qui ne signale pas une violation de données personnelles à l’autorité nationale ou à la personne concernée, comme prévu à l’article 43, risque un à trois ans de prison et une amende de 100 000 à 300 000 DA, ou l’une de ces deux peines.",
    "gdprMapping": {
      "chapter": "Chapter 4 – Controller and processor",
      "article": "Art. 33 GDPR – Notification of a personal data breach to the supervisory authority",
      "content": "In case of a personal data breach, the controller must notify the supervisory authority without undue delay, and within 72 hours if feasible. The processor must notify the controller promptly. Notifications must describe the breach, affected data, consequences, and remedial measures. Documentation must enable verification of compliance."
    },
    "controlType": "Procedural, Organizational",
    "cybercrimeRisk": "An Algerian cloud storage company experiences a breach where hackers access customer files. The company discovers the breach but does not notify the national data protection authority or the affected customers. When the violation is discovered, the CEO is sentenced to 2 years in prison and fined 200,000 DA."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "67",
    "page": "20",
    "legalText": "Est puni d’un emprisonnement d’un (1) an à cinq (5) ans et d’une amende de 500.000 DA à 1.000.000 DA, quiconque effectue un transfert de données à caractère personnel vers un Etat étranger, en violation des dispositions de l’article 44 de la présente loi.",
    "explanation": "Toute personne qui transfère des données personnelles vers un pays étranger en violation de l’article 44 risque un à cinq ans de prison et une amende de 500 000 à 1 000 000 DA.",
    "gdprMapping": {
      "chapter": "Chapter 5 – Transfers of personal data to third countries or international organisations",
      "article": "Art. 44 GDPR – General principle for transfers",
      "content": "Any transfer of personal data to a third country or international organisation shall only occur if the conditions in this Chapter are complied with by the controller and processor. All provisions aim to ensure the protection of natural persons is not undermined."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An Algerian company sends customer personal data, including names, phone numbers, and purchase history, to a foreign marketing firm in a country with weak data protection laws, without authorization from the national authority. The authorities discover the violation, and the CEO is sentenced to 3 years in prison and fined 700,000 DA."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "68",
    "page": "20",
    "legalText": "Le fait, hors les cas prévus par la loi, de mettre ou de conserver en mémoire informatisée, des données à caractère personnel concernant des infractions, des condamnations ou des mesures de sûreté, est puni de six (6) mois à trois (3) ans d'emprisonnement et d’une amende de 60.000 DA à 300.000 DA.",
    "explanation": "Toute personne qui, en dehors des cas autorisés par la loi, enregistre ou conserve des données personnelles sur des infractions, condamnations ou mesures de sûreté risque six mois à trois ans de prison et une amende de 60 000 à 300 000 DA.",
    "gdprMapping": {
      "chapter": "Chapter 2 – Principles",
      "article": "Art. 10 GDPR – Processing of personal data relating to criminal convictions and offences",
      "content": "Processing of personal data relating to criminal convictions and offences may only be carried out under official authority or where authorized by law, with appropriate safeguards. Any comprehensive register of criminal convictions must be under official authority control."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An Algerian private security company starts keeping a secret file of its clients’ criminal histories, thinking it will help them choose “safer” customers. They store details about past convictions and ongoing investigations without any legal authorization. During an inspection, the national data protection authority discovers the illegal files. The manager is sentenced to 2 years in prison and fined 200,000 DA."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "69",
    "page": "20",
    "legalText": "Est puni d’un emprisonnement d’une (1) année à cinq (5) ans et d’une amende de 100.000 à 500.000 DA, tout responsable de traitement, sous-traitant et toute personne qui, en raison de ses fonctions, est chargée de traiter des données à caractère personnel et qui, même par négligence, causent ou facilitent l’usage abusif ou frauduleux des données traitées ou reçues ou les communiquent à des tiers non habilités.",
    "explanation": "Tout responsable de traitement, sous-traitant ou personne manipulant des données qui, même par négligence, permettent un usage abusif ou transmettent des données à des tiers non autorisés risque un à cinq ans de prison et une amende de 100 000 à 500 000 DA.",
    "gdprMapping": {
      "chapter": "Chapter 4 – Controller and processor",
      "article": "Art. 32 GDPR – Security of processing",
      "content": "The controller and the processor must implement technical and organisational measures to ensure a level of security appropriate to the risk, including pseudonymisation, encryption, confidentiality, integrity, availability, resilience, and timely restoration of personal data."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An Algerian online payment company stores customer credit card data. A staff member accidentally uploads the database to an unsecured shared drive, which is then accessed by hackers. Because of this negligence, customers’ data is misused. When investigated, the responsible manager is sentenced to 3 years in prison and fined 300,000 DA."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "70",
    "page": "20",
    "legalText": "La personne morale qui commet les infractions prévues par la présente loi, est punie conformément aux règles édictées par le code pénal.",
    "explanation": "Une entreprise ou organisation qui commet une infraction prévue par cette loi est punie selon les règles du code pénal.",
    "gdprMapping": {
      "chapter": "Chapter 8 – Remedies, liability and penalties",
      "article": "Art. 82 GDPR – Right to compensation and liability",
      "content": "Any person who has suffered damage as a result of an infringement has the right to compensation from the controller or processor. Controllers are liable for infringements, processors only when failing obligations or acting outside instructions. Liability is joint if multiple parties are involved."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An Algerian tech company illegally collects customer data without consent and sells it to third-party advertisers. The authorities prosecute the company itself, not just individual managers, under the national penal code. The company is fined heavily, and executives face additional sanctions."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "71",
    "page": "20",
    "legalText": "Les personnes qui violent les dispositions de la présente loi peuvent encourir les peines complémentaires prévues par le code pénal. L'effacement de tout ou partie des données à caractère personnel faisant l'objet du traitement ayant donné lieu à l'infraction peut être également ordonné. Les membres et les personnels de l’autorité nationale sont habilités à constater l'effacement de ces données.",
    "explanation": "Les personnes qui violent cette loi peuvent recevoir des peines supplémentaires prévues par le code pénal. L’effacement total ou partiel des données personnelles concernées peut aussi être ordonné. Les membres et le personnel de l’autorité nationale peuvent vérifier que ces données ont été effacées.",
    "gdprMapping": {
      "chapter": "Chapter 3 – Rights of the data subject",
      "article": "Art. 17 GDPR – Right to erasure (‘right to be forgotten’)",
      "content": "Data subjects have the right to obtain erasure of personal data without undue delay. The controller must erase data if certain conditions apply (e.g., data no longer needed, consent withdrawn, unlawful processing, legal obligations). Steps must be taken to inform other controllers who have copies. Exceptions exist for freedom of expression, legal obligations, public interest, research, or legal claims."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An e-commerce company illegally keeps customer personal data after they requested deletion. After an investigation, the national data protection authority orders the company to erase all unlawfully stored data. Inspectors verify the deletion. The company is also fined under the national penal code."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "72",
    "page": "20",
    "legalText": "L’objet de l’infraction est confisqué en vue de sa réaffectation ou de sa destruction dans le respect de la législation en vigueur. Les frais de réaffectation ou de destruction sont à la charge du condamné.",
    "explanation": "Les objets liés à l’infraction sont confisqués pour être réutilisés ou détruits selon la loi. Les frais de réaffectation ou de destruction sont à la charge du condamné.",
    "gdprMapping": {
      "chapter": "Chapter 6 – Independent supervisory authorities",
      "article": "Art. 58 GDPR – Powers 2.(g)",
      "content": "Supervisory authorities can order rectification or erasure of personal data, restriction of processing, and notify recipients. They may oversee destruction or reassignment of unlawfully processed data."
    },
    "controlType": "Procedural, Technical",
    "cybercrimeRisk": "A medium-sized logistics company uses USB drives and internal computers to store copies of customers’ ID cards and delivery addresses. These files were collected illegally and kept without authorization. After an investigation, the court orders the confiscation of the USB drives and computers used for this unlawful processing. Some devices are wiped and reassigned for lawful company use, while others are destroyed because they cannot be secured properly. The company is required to pay all costs related to the cleaning and destruction of the equipment."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "73",
    "page": "20",
    "legalText": "La tentative de l’un des délits prévus par la présente loi est punie des mêmes peines encourues en cas d’infractions consommées.",
    "explanation": "La tentative de commettre un délit prévu par cette loi est punie des mêmes peines que si l’infraction avait été réalisée.",
    "gdprMapping": {
      "chapter": "Chapter 8 – Remedies, liability and penalties",
      "article": "Art. 83 GDPR – General conditions for imposing administrative fines",
      "content": "Administrative fines must be effective, proportionate, and dissuasive. Attempted violations are treated similarly to completed ones. Factors such as gravity, intent, mitigation efforts, and prior infringements are considered when imposing fines."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "A startup is preparing a new marketing campaign and plans to upload customer phone numbers to an external advertising platform without consent. Before the campaign goes live, an internal audit discovers the issue and stops it. Even though the messages were never sent, the authorities consider this an attempted data protection violation. The company is still sanctioned because the intent and preparation to process personal data unlawfully were already established."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VI – DES DISPOSITIONS ADMINISTRATIVES ET PENALES / Chapitre 3 – Des dispositions pénales",
    "articleNumber": "74",
    "page": "20",
    "legalText": "En cas de récidive, les peines prévues au présent chapitre sont portées au double.",
    "explanation": "Si une personne commet la même infraction une deuxième fois, la peine prévue sera deux fois plus lourde.",
    "gdprMapping": {
      "chapter": "Chapter 8 – Remedies, liability and penalties",
      "article": "Art. 83 GDPR – General conditions for imposing administrative fines 2.(e)",
      "content": "Prior infringements are taken into account when imposing fines; repeat violations result in harsher penalties."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "An online service provider is fined for sending promotional emails without user consent. One year later, after promising to fix the issue, the company continues the same practice. When the authority discovers the violation again, the penalties are much heavier because it is a repeat offence."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VII – DISPOSITIONS TRANSITOIRES ET FINALES",
    "articleNumber": "75",
    "page": "20",
    "legalText": "Sous peine des sanctions prévues à l’article 56 de la présente loi, les personnes effectuant une activité de traitement des données à caractère personnel à la date de la promulgation de la présente loi doivent se conformer aux dispositions de celle-ci dans un délai maximum d’un (1) an à compter de la date d’installation de l’autorité nationale.",
    "explanation": "Toutes les personnes qui traitent des données personnelles à la date d’entrée en vigueur de la loi doivent se mettre en conformité avec la loi dans un délai d’un an après l’installation de l’autorité nationale, sous peine des sanctions prévues à l’article 56.",
    "gdprMapping": {
      "chapter": "Chapter 11 – Final provisions",
      "article": "Art. 99 GDPR – Entry into force and application 1.",
      "content": "This Regulation enters into force on the twentieth day after its publication. Organizations already processing data must comply within a set transition period."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "When Law 18-07 enters into force, an Algerian HR software company is already processing employee data for several clients. The company is given one year after the creation of the national data protection authority to update its privacy policies, secure its databases, and train staff. However, the company ignores these obligations. After the one-year period ends, inspectors find multiple compliance gaps and impose sanctions under Article 56."
  },
  {
    "lawNumber": "18-07",
    "chapter": "TITRE VII – DISPOSITIONS TRANSITOIRES ET FINALES",
    "articleNumber": "76",
    "page": "20",
    "legalText": "La présente loi sera publiée au Journal officiel de la République algérienne démocratique et populaire. Fait à Alger, le 25 Ramadhan 1439 correspondant au 10 juin 2018.",
    "explanation": "Cette loi sera publiée dans le Journal officiel de l’Algérie. Elle a été adoptée à Alger le 25 Ramadhan 1439, soit le 10 juin 2018.",
    "gdprMapping": {
      "chapter": "Chapter 11 – Final provisions",
      "article": "Art. 99 GDPR – Entry into force and application 2.",
      "content": "This Regulation applies from 25 May 2018. Publication in the official journal marks the start of the legal obligations and timelines for compliance."
    },
    "controlType": "Procedural",
    "cybercrimeRisk": "After Law 18-07 is officially published in the Algerian Official Journal on 10 June 2018, companies become aware that new data protection rules now exist. Even though sanctions do not apply immediately, the publication marks the official entry into force of the law. From this date, organizations know they must prepare to comply within the legal deadline."
  }
];

export const enrichedArticlesLaw2511: EnrichedArticleData[] = [
  {
    lawNumber: "25-11",
    chapter: "Chapitre I bis - Du délégué à la protection des données",
    articleNumber: "41 bis",
    page: "15",
    legalText: "Le responsable du traitement et l'autorité compétente désignent un délégué à la protection des données à caractère personnel, choisi en fonction de ses qualités professionnelles.",
    explanation: "Le responsable du traitement et l'autorité compétente doivent désigner un délégué à la protection des données qualifié. Les juridictions ne sont pas concernées lorsqu'elles rendent la justice. Un même délégué peut être partagé entre plusieurs organismes.",
    gdprMapping: {
      chapter: "Chapter 4 - Controller and processor",
      article: "Art. 37 GDPR - Designation of the data protection officer",
      content: "The controller and the processor shall designate a data protection officer where the processing is carried out by a public authority or where core activities require regular and systematic monitoring."
    },
    controlType: "Organizational, Procedural",
    cybercrimeRisk: "A large healthcare provider fails to designate a qualified Data Protection Officer despite processing sensitive health data on a large scale. When a data breach occurs, there is no designated expert to coordinate response, notify authorities, or ensure compliance procedures are followed."
  },
  {
    lawNumber: "25-11",
    chapter: "Chapitre I bis - Du délégué à la protection des données",
    articleNumber: "41 bis 1",
    page: "15",
    legalText: "Le délégué à la protection des données est chargé d'informer, conseiller, contrôler le respect de la loi, fournir des conseils sur l'analyse d'impact, et assurer le lien avec l'autorité nationale.",
    explanation: "Le délégué à la protection des données a pour mission d'informer et de conseiller, de veiller au respect de la loi, d'accompagner l'analyse d'impact, et d'assurer le lien avec l'autorité nationale.",
    gdprMapping: {
      chapter: "Chapter 4 - Controller and processor",
      article: "Art. 39 GDPR - Tasks of the data protection officer",
      content: "The data protection officer shall: inform and advise the controller; monitor compliance with the Regulation; provide advice on data protection impact assessments; cooperate with the supervisory authority."
    },
    controlType: "Organizational, Procedural",
    cybercrimeRisk: "An organization designates a DPO but fails to give them necessary authority or resources. The DPO cannot effectively monitor compliance or advise on high-risk processing. When authorities investigate after a complaint, they find systematic violations that the DPO had no power to prevent."
  },
  {
    lawNumber: "25-11",
    chapter: "Chapitre 1 bis 1 - Des registres et carnets",
    articleNumber: "41 bis 2",
    page: "15",
    legalText: "Le responsable du traitement tient un registre des activités de traitement comprenant : noms et coordonnées, finalités, base juridique, catégories de destinataires, catégories de personnes et données, délais d'effacement, mesures de sécurité.",
    explanation: "Le responsable du traitement doit tenir un registre retraçant l'ensemble des opérations, indiquant qui traite, pourquoi, à qui communiqué, quelles catégories de données, durée de conservation et mesures de sécurité.",
    gdprMapping: {
      chapter: "Chapter 4 - Controller and processor",
      article: "Art. 30 GDPR - Records of processing activities",
      content: "Each controller shall maintain a record containing: name/contact details; purposes; categories of data subjects and personal data; recipients; transfers; retention periods; security measures description."
    },
    controlType: "Organizational, Procedural",
    cybercrimeRisk: "A company maintains incomplete or outdated processing records. When the national authority requests documentation during an audit, the company cannot demonstrate compliance with data protection principles or identify all processing activities and data flows."
  },
  {
    lawNumber: "25-11",
    chapter: "Chapitre 1 bis 1 - Des registres et carnets",
    articleNumber: "41 bis 3",
    page: "15-16",
    legalText: "Le responsable et le sous-traitant tiennent un carnet automatisé des opérations de traitement : collecte, inscription, organisation, conservation, modification, consultation, communication, verrouillage, effacement, etc. Le carnet identifie les motifs, date, heure et personne ayant utilisé les données.",
    explanation: "Le responsable et le sous-traitant doivent tenir un journal automatisé de toutes les opérations sur les données (consultation, modification, suppression, etc.), incluant qui a fait quoi et quand. Ce journal aide à vérifier la légalité du traitement et la sécurité.",
    gdprMapping: {
      chapter: "Chapter 4 - Controller and processor",
      article: "Art. 32 GDPR - Security of processing",
      content: "The controller and processor shall implement appropriate technical and organisational measures including the ability to ensure ongoing confidentiality, integrity, availability and a process for regularly testing and evaluating effectiveness."
    },
    controlType: "Technical, Organizational",
    cybercrimeRisk: "A financial institution processes customer transactions but fails to maintain detailed operation logs. When fraudulent access occurs, investigators cannot determine who accessed what data, when the breach occurred, or what information was compromised, hindering incident response and legal proceedings."
  },
  {
    lawNumber: "25-11",
    chapter: "Chapitre 1er - Principes fondamentaux",
    articleNumber: "45 bis",
    page: "16",
    legalText: "Le traitement des données à des fins de prévention, détection, investigations, poursuites pénales ne peut être effectué que par l'autorité judiciaire, les services légalement habilités, les auxiliaires de justice et l'administration pénitentiaire, dans leurs limites d'attributions.",
    explanation: "Le traitement des données à caractère personnel à des fins pénales est strictement réservé aux autorités judiciaires et aux organismes légalement habilités, chacun dans la limite de ses compétences. Le consentement n'est pas exigé dans ce cadre.",
    gdprMapping: {
      chapter: "Part 3 - Law Enforcement Directive (EU) 2016/680",
      article: "Art. 1 - Subject matter and objectives",
      content: "This Directive lays down rules relating to the protection of natural persons with regard to processing of personal data by competent authorities for purposes of prevention, investigation, detection or prosecution of criminal offences or execution of criminal penalties."
    },
    controlType: "Procedural, Organizational",
    cybercrimeRisk: "A private security company collects and processes personal data for investigations without being a legally authorized authority. They share sensitive information with clients and other third parties, violating the restriction that only judicial and authorized law enforcement entities can process data for criminal justice purposes."
  },
  {
    lawNumber: "25-11",
    chapter: "Chapitre 4 - De l'étude d'impact",
    articleNumber: "45 bis 6",
    page: "17",
    legalText: "Lorsqu'un traitement, notamment utilisant de nouvelles technologies, est susceptible d'engendrer des risques élevés, le responsable doit étudier l'impact avant le traitement : description des opérations, évaluation des risques, mesures envisagées, garanties et preuves de conformité.",
    explanation: "Lorsque un traitement, surtout avec nouvelles technologies, risque de porter atteinte aux droits et libertés, le responsable doit analyser ces risques avant de commencer. Cette analyse doit expliquer le traitement prévu, évaluer les risques et préciser les mesures de protection.",
    gdprMapping: {
      chapter: "Chapter 4 - Controller and processor, Section 3",
      article: "Art. 35 GDPR - Data protection impact assessment",
      content: "Where a type of processing is likely to result in a high risk to the rights and freedoms of natural persons, the controller shall, prior to the processing, carry out an assessment of the impact of the envisaged processing operations on the protection of personal data."
    },
    controlType: "Organizational, Procedural",
    cybercrimeRisk: "A city government plans to deploy AI-powered facial recognition cameras across public spaces for law enforcement purposes. Without conducting a proper data protection impact assessment, they fail to identify risks such as mass surveillance, discrimination, false identifications, or function creep. The system is deployed and later found to violate fundamental rights."
  },
  {
    lawNumber: "25-11",
    chapter: "Chapitre 4 - De l'étude d'impact",
    articleNumber: "45 bis 8",
    page: "17",
    legalText: "En cas de violation de données, le responsable doit en informer l'autorité nationale au plus tard 5 jours après en avoir pris connaissance. Le sous-traitant doit informer le responsable immédiatement. La notification comprend : nature de la violation, conséquences possibles, mesures prises ou proposées.",
    explanation: "En cas de violation de données personnelles, le responsable doit en informer l'autorité nationale dans un délai de 5 jours. Si ce délai n'est pas respecté, il faut expliquer le retard. Le sous-traitant doit informer immédiatement le responsable. La notification doit préciser la nature, conséquences et mesures correctives.",
    gdprMapping: {
      chapter: "Chapter 4 - Controller and processor",
      article: "Art. 33 GDPR - Notification of a personal data breach to the supervisory authority",
      content: "In the case of a personal data breach, the controller shall without undue delay and, where feasible, not later than 72 hours after having become aware of it, notify the personal data breach to the supervisory authority."
    },
    controlType: "Organizational, Procedural",
    cybercrimeRisk: "A hospital suffers a ransomware attack that encrypts patient medical records. The hospital delays notifying the national authority for two weeks while trying to handle the situation internally and negotiate with attackers. This delay violates the 5-day notification requirement and prevents authorities from coordinating a proper response, potentially affecting other healthcare providers."
  },
  {
    lawNumber: "25-11",
    chapter: "Chapitre 4 - De l'étude d'impact",
    articleNumber: "45 bis 10",
    page: "17-18",
    legalText: "Si la violation présente un risque élevé pour les droits et libertés, le responsable doit informer la personne concernée clairement, en expliquant les conséquences et en donnant ses coordonnées. Cette notification peut être retardée ou limitée si nécessaire pour ne pas gêner les enquêtes ou la sécurité publique.",
    explanation: "Si une violation de données présente un risque élevé, le responsable doit informer les personnes concernées clairement et simplement. Cependant, cette notification peut être retardée si cela est nécessaire pour ne pas gêner les enquêtes, la sécurité publique ou la protection des droits d'autrui.",
    gdprMapping: {
      chapter: "Chapter 4 - Controller and processor",
      article: "Art. 34 GDPR - Communication of a personal data breach to the data subject",
      content: "When the personal data breach is likely to result in a high risk to the rights and freedoms of natural persons, the controller shall communicate the personal data breach to the data subject without undue delay."
    },
    controlType: "Organizational, Procedural",
    cybercrimeRisk: "An e-commerce platform discovers that hackers accessed customers' full credit card details and passwords. Fearing reputational damage and customer exodus, the company delays notifying affected individuals while quietly fixing the vulnerability. Customers continue using compromised credentials, leading to fraud and identity theft that could have been prevented with timely notification."
  },
  {
    lawNumber: "25-11",
    chapter: "Chapitre 6 - Du transfert des données",
    articleNumber: "45 bis 13",
    page: "18",
    legalText: "L'autorité compétente évalue le niveau de protection garanti par l'État ou l'organisation internationale dans les transferts de données : respect des droits de l'Homme, lois en vigueur, mesures de sécurité, existence d'une autorité de contrôle. Si les garanties sont insuffisantes, le transfert n'est possible que pour protéger la vie, prévenir un danger ou pour enquêtes pénales.",
    explanation: "L'autorité compétente vérifie si un pays étranger ou une organisation internationale protège correctement les données personnelles avant d'autoriser un transfert. Si la protection est insuffisante, le transfert n'est possible que s'il est nécessaire pour protéger la vie, prévenir un danger pour la sécurité publique, ou pour des enquêtes pénales.",
    gdprMapping: {
      chapter: "Chapter 5 - Transfers of personal data to third countries",
      article: "Art. 45 GDPR - Transfers on the basis of an adequacy decision",
      content: "A transfer of personal data to a third country may take place where the Commission has decided that the third country ensures an adequate level of protection."
    },
    controlType: "Procedural, Organizational",
    cybercrimeRisk: "Law enforcement shares criminal intelligence data with a foreign country that lacks adequate data protection laws and has a history of human rights violations. The data includes information about political dissidents and whistleblowers. Without proper safeguards, the transfer exposes individuals to persecution, torture, or extrajudicial detention in the receiving country."
  },
  {
  lawNumber: "25-11",
  chapter: "Chapitre 6 - Du transfert des données vers un pays étranger ou à une organisation internationale",
  articleNumber: "45 bis 14",
  page: "18",
  legalText: "— Les données à caractère personnel qui proviennent d'un pays étranger ou d'une organisation internationale ne peuvent être transférées, vers un autre Etat ou à une autre organisation internationale, à moins que l'Etat ou l'organisation internationale qui a envoyé les données n'ait préalablement accepté ce transfert. Toutefois, s'il n'est pas possible d'obtenir l'autorisation préalable en temps utile, les données concernées peuvent être transmises, sans l’accord préalable, lorsque ce transfert est nécessaire pour les intérêts fondamentaux de l'Etat, ou pour empêcher une menace grave et immédiate à la sécurité publique de l'Etat concerné ou de celle d’un autre Etat. L'autorité à l'origine des données à caractère personnel est immédiatement informée. L’autorité compétente peut, avant le transfert des données à caractère personnel, demander l’avis de l'autorité nationale.",
  explanation: "Les données personnelles reçues d’un pays ou d’une organisation internationale ne peuvent être transférées ailleurs que si l’expéditeur a donné son accord. Si cet accord n’est pas possible à temps, le transfert peut se faire seulement pour protéger les intérêts fondamentaux de l’État ou prévenir un danger grave et immédiat pour la sécurité publique. L’autorité qui a fourni les données doit être informée immédiatement, et l’autorité compétente peut demander l’avis de l’autorité nationale avant le transfert.",
  gdprMapping: {
    chapter: "Chapter 5 - Transfers of personal data to third countries or international organisations",
    article: "Art. 44 GDPR",
    content: "General principle for transfers: Any transfer of personal data which are undergoing processing or are intended for processing after transfer to a third country or to an international organisation shall take place only if, subject to the other provisions of this Regulation, the conditions laid down in this Chapter are complied with by the controller and processor, including for onward transfers of personal data from the third country or an international organisation to another third country or to another international organisation. All provisions in this Chapter shall be applied in order to ensure that the level of protection of natural persons guaranteed by this Regulation is not undermined."
  },
  controlType: "Organizational, Procedural",
  cybercrimeRisk: "An international health organization sends patient data to a country’s national health authority. The authority forwards the data to another foreign research institute without obtaining prior consent from the originating organization. Sensitive patient information is exposed due to weak safeguards, causing privacy violations, public outcry, and regulatory sanctions for failing to follow proper transfer procedures."
}
];