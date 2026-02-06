export interface Law {
  id: string;
  title: string;
  number: string;
  category: string;
  description: string;
  enacted: string;
  keyProvisions: string[];
  fullText: string;
}

export const laws: Law[] = [
  {
    id: "law-18-07",
    title: "Protection of Personal Data",
    number: "Law 18-07",
    category: "Data Protection",
    description: "This law establishes the framework for the protection of individuals with regard to the processing of personal data in Algeria. It sets fundamental principles for lawful processing, creates the National Authority for Personal Data Protection (ANPDP), and establishes rights for data subjects and obligations for data controllers.",
    enacted: "June 10, 2018",
    keyProvisions: [
      "Defines personal data as any information relating to an identified or identifiable natural person",
      "Establishes principles for lawful processing including consent, purpose limitation, data minimization, and data accuracy",
      "Creates the National Authority for the Protection of Personal Data (ANPDP) as an independent administrative authority",
      "Requires data controllers to implement appropriate technical and organizational security measures",
      "Grants individuals rights including information, access, rectification, and opposition to processing",
      "Prohibits processing of sensitive data (racial origin, political opinions, religious beliefs, health data) except in specific circumstances",
      "Requires prior declaration or authorization for data processing activities",
      "Establishes restrictions on cross-border data transfers to countries without adequate protection",
      "Prohibits automated decision-making with legal effects based solely on automated processing",
      "Establishes criminal and administrative penalties for violations including fines and imprisonment"
    ],
    fullText: `Law No. 18-07 of June 10, 2018 relating to the protection of individuals with regard to the processing of personal data.

TITLE I - GENERAL PROVISIONS

Article 1: This law aims to establish rules for the protection of natural persons with regard to the processing of personal data.

Article 2: The processing of personal data, regardless of its origin or form, must be carried out with respect for human dignity, privacy, public freedoms, and must not infringe upon the rights, honor, and reputation of individuals.

Article 3 - Definitions:
- "Personal data": any information, regardless of its medium, concerning an identified or identifiable natural person, directly or indirectly, particularly by reference to an identification number or to one or more elements specific to their physical, physiological, genetic, biometric, psychological, economic, cultural or social identity
- "Data subject": any natural person whose personal data is subject to processing
- "Processing": any operation or set of operations performed using automated or non-automated means applied to personal data, such as collection, recording, organization, storage, adaptation, modification, extraction, consultation, use, communication, dissemination, interconnection, locking, encryption, erasure or destruction
- "Consent": any manifestation of will, with full knowledge, by which the data subject or their legal representative accepts that their personal data be subject to manual or electronic processing
- "Sensitive data": personal data revealing racial or ethnic origin, political opinions, religious or philosophical beliefs, trade union membership, or relating to health including genetic data
- "Data controller": natural or legal person, public or private, or any other entity that determines the purposes and means of data processing
- "Processor": any person who processes personal data on behalf of the data controller

Article 4: This law applies to automated or non-automated processing of personal data when:
1. The data controller is established in Algeria
2. The controller uses means located in Algeria for processing purposes

Article 5: Health data processing for research, studies, evaluation is subject to this law, except for individual medical follow-up and internal studies by treating physicians.

Article 6: Excluded from this law:
1. Personal or domestic activities not intended for third parties
2. Data for national defense and security purposes
3. Data for prevention, prosecution of offenses and judicial databases

TITLE II - FUNDAMENTAL PRINCIPLES

Chapter I - Prior Consent and Data Quality

Article 7: Processing can only be carried out with express consent of the data subject. Consent is not required when processing is necessary for:
- Legal obligation
- Safeguarding life of the data subject
- Contract execution
- Public interest mission
- Legitimate interest pursued by the controller

Article 8: Processing data concerning a child requires consent from their legal representative or court authorization.

Article 9: Personal data must be:
a) Processed lawfully and fairly
b) Collected for specified, explicit and legitimate purposes
c) Adequate, relevant and not excessive
d) Accurate, complete and updated
e) Retained only as long as necessary

Article 10: Data relating to offenses, penalties and security measures can only be processed by judicial authorities, public authorities, public service entities and legal auxiliaries.

Article 11: No judicial decision involving assessment of a person's behavior may be based solely on automated processing. No decision with legal effects may be based solely on automated profiling.

Chapter II - Prior Procedures

Article 12: Any processing operation is subject to prior declaration or authorization by the National Authority.

Section I - Declaration

Article 13: Prior declaration must be filed with the National Authority. A receipt is issued within 48 hours. Processing can begin upon receipt.

Article 14: Declaration must include:
1. Name and address of data controller
2. Nature, characteristics and purposes of processing
3. Categories of data subjects and data
4. Recipients of the data
5. Cross-border transfers
6. Retention period
7. Rights exercise procedures
8. Security measures
9. Interconnections and transfers to third parties

Article 15: The National Authority establishes lists of simplified declarations for low-risk processing.

Article 16: Public registers open to consultation are exempt from declaration but must designate a responsible person.

Section II - Authorization

Article 17: The National Authority may require authorization if processing presents clear dangers to privacy and fundamental rights.

Article 18: Processing of sensitive data is prohibited. However, it may be authorized for compelling public interest, express consent, or legal provision. Exceptions include:
a) Defense of vital interests
b) Non-profit organizations for legitimate activities
c) Publicly disclosed data
d) Legal rights defense
e) Medical purposes by qualified professionals

Article 19: Interconnection of files with different purposes requires National Authority authorization.

Article 20: Authorization decisions must be rendered within 2 months (extendable once).

Article 21: Health research processing is authorized based on public interest evaluation.

TITLE III - NATIONAL AUTHORITY FOR PERSONAL DATA PROTECTION

Article 22: An independent administrative authority for personal data protection is created, reporting to the President of the Republic, with legal personality and financial autonomy.

Article 23: Composed of:
- 3 personalities including president chosen by the President of the Republic
- 3 magistrates from Supreme Court and Council of State
- 2 Parliament members
- Representatives from various ministries and institutions

Article 24: Members take oath before Algiers Court.

Article 25: Missions include:
1. Issuing authorizations and receiving declarations
2. Informing persons of their rights
3. Advising on data processing
4. Receiving complaints
5. Authorizing cross-border transfers
6. Ordering modifications, closure or destruction of data
7. Proposing legislative improvements
8. Publishing decisions
9. International cooperation
10. Imposing administrative sanctions
11. Establishing standards
12. Developing codes of conduct

Article 28: A national register of data protection is maintained.

Article 29: The Authority may establish regulations for specific sectors.

Article 30: The Authority may require encryption for network data circulation.

TITLE IV - RIGHTS OF DATA SUBJECTS

Chapter 1 - Right to Information

Article 32: Data subjects must be informed before collection of:
- Controller identity
- Processing purposes
- Additional information including recipients, obligations, rights and transfers

Chapter 2 - Right of Access

Article 34: Data subjects can obtain:
- Confirmation whether data is being processed
- Communication of their data in intelligible form
- Information about data origin

Chapter 3 - Right to Rectification

Article 35: Data subjects can obtain free of charge:
a) Update, rectification, erasure or locking of non-compliant data within 10 days
b) Notification to third parties of any rectification

Chapter 4 - Right to Object

Article 36: Data subjects can object to processing for legitimate reasons and to use of data for commercial prospecting.

Chapter 5 - Prohibition of Direct Prospecting

Article 37: Direct prospecting via automated calls, fax or email is prohibited without prior consent. Exception for existing customer relationships with opt-out option.

TITLE V - OBLIGATIONS OF DATA CONTROLLERS

Chapter 1 - Confidentiality and Security

Article 38: Controllers must implement appropriate technical and organizational measures to protect data against accidental or unlawful destruction, loss, alteration, unauthorized disclosure or access.

Article 39: Processors must provide sufficient guarantees. Processing must be governed by contract specifying controller's instructions and security obligations.

Article 40: Controllers and persons with access to data are bound by professional secrecy.

Article 41: Persons accessing data can only process it on controller's instructions, except for legal obligations.

Chapter 2 - Electronic Certification and Signature

Article 42: Data collected by electronic certification service providers can only be processed for certification purposes with express consent.

Chapter 3 - Electronic Communications

Article 43: Service providers must notify the Authority and affected individuals of data breaches that may affect privacy. An inventory of breaches must be maintained.

Chapter 4 - Cross-Border Transfers

Article 44: Cross-border transfers require National Authority authorization and adequate protection level in recipient country. Assessment considers:
- Legal provisions
- Security measures
- Processing characteristics
Transfers that threaten public security or vital state interests are prohibited.

Article 45: Derogations allow transfers without adequate protection when:
1. Data subject consents
2. Necessary for: life protection, public interest, legal rights, contract execution, judicial assistance, medical treatment
3. Pursuant to international agreements
4. Authorized by National Authority

TITLE VI - ADMINISTRATIVE AND CRIMINAL PROVISIONS

Chapter 1 - Administrative Procedures

Article 46: Non-compliance results in:
- Warning
- Formal notice
- Temporary or permanent withdrawal of receipt/authorization
- Fine

Article 47: Fine of 500,000 DA for refusing rights or failing to notify.

Article 48: Authorization may be withdrawn if processing threatens national security or public morals.

Chapter 2 - Procedural Rules

Article 49: The Authority can investigate in all premises except dwellings and access all data and documents.

Article 50: In addition to judicial police, other control agents designated by the Authority can investigate violations.

Article 51: Violations are recorded in reports transmitted to the prosecutor.

Article 52: Injured parties can seek conservatory measures and compensation from competent courts.

Article 53: Algerian courts have jurisdiction over violations committed abroad by Algerians or persons domiciled in Algeria.

Chapter 3 - Criminal Provisions

Article 54: Violation of Article 2 (dignity, privacy): 2-5 years imprisonment and 200,000-500,000 DA fine

Article 55: Processing without consent: 1-3 years and 100,000-300,000 DA fine

Article 56: Processing without declaration/authorization: 2-5 years and 200,000-500,000 DA fine

Article 57: Processing sensitive data without consent: 2-5 years and 200,000-500,000 DA fine

Article 58: Processing for unauthorized purposes: 6 months-1 year and 60,000-100,000 DA fine

Article 59: Fraudulent data collection: 1-3 years and 100,000-300,000 DA fine

Article 60: Unauthorized access to data: 2-5 years and 200,000-500,000 DA fine

Article 61: Obstructing the Authority: 6 months-2 years and 60,000-200,000 DA fine

Article 62: Breach of professional secrecy: penalties per Criminal Code Article 301

Article 63: Unauthorized access to national register: 1-3 years and 100,000-300,000 DA fine

Article 64: Refusing data subject rights: 2 months-2 years and 20,000-200,000 DA fine

Article 65: Security violations or excessive retention: 200,000-500,000 DA fine

Article 66: Failure to notify breaches: 1-3 years and 100,000-300,000 DA fine

Article 67: Illegal cross-border transfers: 1-5 years and 500,000-1,000,000 DA fine

Article 68: Unauthorized processing of offense data: 6 months-3 years and 60,000-300,000 DA fine

Article 69: Abuse or fraudulent use of data: 1-5 years and 100,000-500,000 DA fine

Article 70: Legal persons subject to Criminal Code provisions

Article 71: Additional penalties may apply including data erasure orders

Article 72: Instrumentalities subject to confiscation

Article 73: Attempts punished same as completed offenses

Article 74: Repeat offenses punished at double

TITLE VII - TRANSITIONAL PROVISIONS

Article 75: Existing processing activities must comply within 1 year of Authority installation.

Article 76: Publication in Official Journal.`
  },
  {
    id: "law-25-11",
    title: "Amendment to Personal Data Protection Law",
    number: "Law 25-11",
    category: "Data Protection",
    description: "This law amends and complements Law 18-07 by introducing new concepts such as biometric data, profiling, and pseudonymization. It establishes requirements for data protection officers, impact assessments, and creates a comprehensive framework for processing personal data for law enforcement purposes including prevention, detection, investigation and prosecution of crimes.",
    enacted: "July 24, 2025",
    keyProvisions: [
      "Introduces new definitions: biometric data, profiling, pseudonymization, competent authority, data breach, and international organization",
      "Mandates designation of Data Protection Officers (DPO) by data controllers and competent authorities",
      "Requires DPOs to inform, advise, monitor compliance, and serve as contact point with the National Authority",
      "Establishes regional control and audit poles within the National Authority",
      "Requires maintenance of processing activity registers and automated operation logs by controllers and processors",
      "Mandates data protection impact assessments for high-risk processing using new technologies",
      "Creates comprehensive framework for law enforcement data processing covering prevention, detection, investigation and prosecution",
      "Establishes special provisions for processing by judicial authorities, law enforcement, and prison services",
      "Requires data breach notification to the National Authority within 5 days and to data subjects if high risk",
      "Allows limited restrictions on data subject rights for law enforcement purposes when necessary and proportionate",
      "Regulates cross-border transfers of law enforcement data with adequacy assessment requirements",
      "Distinguishes between different categories of persons in law enforcement databases (suspects, convicted persons, victims, witnesses)"
    ],
    fullText: `Law No. 25-11 of July 24, 2025 amending and complementing Law No. 18-07 of June 10, 2018 relating to the protection of individuals with regard to the processing of personal data.

The President of the Republic,

Having regard to the Constitution, particularly Articles 47, 139 (1st indent), 143, 144 (paragraph 2), 145 and 148;

Having regard to the International Covenant on Civil and Political Rights adopted by the United Nations General Assembly on December 16, 1966, to which Algeria acceded by Presidential Decree No. 89-67 of May 16, 1989;

Having regard to Organic Law No. 18-15 of September 2, 2018, as amended and supplemented, relating to finance laws;

Having regard to Organic Law No. 23-14 of August 27, 2023 relating to information;

Having regard to Order No. 66-155 of June 8, 1966, as amended and supplemented, containing the Code of Criminal Procedure;

Having regard to Order No. 66-156 of June 8, 1966, as amended and supplemented, containing the Penal Code;

Having regard to Law No. 08-09 of February 25, 2008, as amended and supplemented, containing the Code of Civil and Administrative Procedure;

Having regard to Law No. 09-04 of August 5, 2009 establishing special rules relating to the prevention and fight against offenses related to information and communication technologies;

Having regard to Law No. 15-03 of February 1, 2015 relating to the modernization of justice;

Having regard to Law No. 15-04 of February 1, 2015 establishing general rules relating to electronic signature and certification;

Having regard to Law No. 18-07 of June 10, 2018 relating to the protection of individuals with regard to the processing of personal data;

After opinion of the Council of State,
After adoption by Parliament,

Promulgates the law with the following content:

Article 1: This law aims to amend and supplement Law No. 18-07 of June 10, 2018 relating to the protection of individuals with regard to the processing of personal data.

Article 2: Articles 3 and 6 of Law No. 18-07 are amended and supplemented as follows:

"Article 3 - The following definitions are added:

- Biometric data: personal data resulting from specific technical processing relating to the physical, physiological or behavioral characteristics of a natural person, which allow or confirm their unique identification;

- Profiling: any form of use of personal data to evaluate certain personal aspects relating to a natural person, in particular to analyze or predict elements concerning work performance, economic situation, health, personal preferences, personal interests, reliability, behavior, location or movements of that person;

- Pseudonymization: processing of personal data in such a way that they can no longer be attributed to a data subject without the use of additional information;

- Competent authority: any public authority competent in the field of prevention and detection of offenses, investigations, inquiries and prosecutions, or any body or entity enjoying prerogatives of public power and exercising public force powers for purposes of prevention and detection of offenses, investigations, inquiries, criminal prosecutions, execution and application of sentences;

- Personal data breach: any breach of security leading to, accidentally or unlawfully, the destruction, loss, modification, unauthorized disclosure or access to personal data transmitted, stored or otherwise processed;

- International organization: any entity and its affiliated bodies governed by public international law, or any other body created by an agreement between two or more States, or pursuant to such an agreement."

"Article 6: The following are excluded from the scope of this law:
1- (unchanged)
2- Data relating to national defense and security."

Article 3: Law No. 18-07 is supplemented by Article 27 bis as follows:

"Article 27 bis: The National Authority is equipped with regional poles responsible for control and audit with institutions and persons processing personal data."

Article 4: Title V of Law No. 18-07 is supplemented by Chapter I bis entitled "Data Protection Officer", comprising Articles 41 bis and 41 bis 1, as follows:

"Chapter I bis - Data Protection Officer"

"Article 41 bis: The data controller and the competent authority shall each designate a data protection officer, chosen based on professional qualities, particularly specialized knowledge of law and data protection practices.

Courts are exempt from this obligation when exercising their jurisdictional functions.

A single data protection officer may be designated for several competent authorities and data controllers, taking into account their organizational structure and size.

The data controller and competent authorities communicate to the National Authority the contact information of the data protection officer."

"Article 41 bis 1: The data protection officer is responsible for:
- Informing and advising the data controller and staff responsible for processing of their obligations
- Monitoring compliance with this law and internal procedures, including allocation of responsibilities, awareness and training of staff
- Providing advice on data protection impact assessment and monitoring its implementation
The data protection officer is the focal point with the National Authority."

Article 5: Title V of Law No. 18-07 is supplemented by Chapter 1 bis 1 entitled "Processing Registers and Logs", comprising Articles 41 bis 2 and 41 bis 3:

"Chapter 1 bis 1 - Processing Registers and Logs"

"Article 41 bis 2: The data controller maintains a register of processing activities carried out under their responsibility, including:
- Names and contact details of the controller and their delegate
- Purposes and legal basis of the processing operation
- Categories of recipients to whom personal data has been or will be communicated
- Description of categories of persons and personal data concerned
- Deadlines for partial or total erasure of personal data
- General description of technical and organizational security measures

The processor also maintains a register of processing activities carried out on behalf of the controller, including the processor's name and contact details, categories of processing, and security measures.

Registers must be maintained in paper or electronic format and made available to the National Authority upon request."

"Article 41 bis 3: The data controller and processor each maintain an automated log of personal data processing operations including at least: collection, registration, organization, storage, adaptation, modification, extraction, consultation, use, communication, dissemination, interconnection, locking, encryption, erasure or destruction.

The operations log identifies the reasons, date and time of operations and, where possible, the identity of the person who used, consulted or disclosed the data, and the identity of recipients. It is made available to the National Authority upon request.

The log is used exclusively for verification of lawfulness, internal control, guaranteeing data integrity and security, and for criminal proceedings."

Article 6: Law No. 18-07 is supplemented by Title V bis entitled "Processing of Personal Data for Prevention and Detection of Offenses, Investigations, Inquiries, Criminal Prosecutions, Execution and Application of Sentences", comprising Articles 45 bis to 45 bis 14:

"Title V bis - Processing of Personal Data for Law Enforcement Purposes"

Chapter 1 - Fundamental Principles

"Article 45 bis: Processing of personal data for prevention and detection of offenses, investigations, inquiries, criminal prosecutions, execution and application of sentences may only be carried out by:
- Judicial authority
- Services and bodies legally authorized to investigate offenses and identify perpetrators
- Legal auxiliaries, within their legal powers
- Prison administration services

Processing must define the controller, purpose, data subjects, recipients, data origin and security measures, respecting Article 9(1).

Prior consent of the data subject is not required for processing under this title.

Data collected by competent authorities can only be processed for law enforcement purposes. For other purposes, relevant legislative provisions apply."

"Article 45 bis 1: Judicial decisions requiring assessment of a person's behavior cannot be based solely on automated processing of personal data involving evaluation of certain aspects of their personality.

Any other decision producing legal effects cannot be taken solely on automated processing for profiling purposes.

Decisions taken in the context of contract conclusion or execution where the person has been able to present observations, or satisfying the person's requests, are not considered as based solely on automated processing."

"Article 45 bis 2: When personal data appears in an order, judgment, ruling or judicial file, relevant provisions of the Criminal Procedure Code must be taken into account."

Chapter 2 - Controller Obligations

"Article 45 bis 3: The data controller must, where possible, clearly distinguish data relating to categories of persons:
- Persons with serious reasons to believe they have committed or are about to commit an offense
- Persons convicted of an offense
- Victims or persons supposed to be victims
- Persons who may be called to testify or provide information about offenses

The controller must also maintain the registers required by Articles 41 bis 2 and 41 bis 3."

Chapter 3 - Rights of Data Subjects

"Article 45 bis 4: The data subject benefits from rights provided in Articles 32 (points 1, 2 and 3 of paragraph 1), 34 and 35.

However, these rights may be restricted, refused or delayed, in whole or in part, when necessary and proportionate to preserve fundamental rights and freedoms and legitimate interests, in order to:
1. Avoid obstructing official or judicial investigations or procedures
2. Avoid obstructing prevention or detection measures, investigations, inquiries, prosecutions, execution or application of sentences
3. Protect public security or national security
4. Protect the rights and freedoms of others

The controller must inform the data subject in writing or electronically of any refusal, limitation or delay and their reasons, as well as the right to lodge a complaint with the National Authority or judicial recourse."

"Article 45 bis 5: The data subject may exercise rights through the National Authority.

The controller must inform the data subject of this possibility.

The National Authority must inform the data subject that all necessary examinations and verifications have been carried out or of their right to judicial recourse."

Chapter 4 - Impact Assessment and Data Breaches

"Article 45 bis 6: When a type of processing, particularly using new technologies, is likely to result in high risks to the rights and freedoms of individuals, the controller must study, before processing, the impact of processing operations, taking into account nature, scope, context and objectives.

The study must include a general description of processing operations, risk assessment for rights and freedoms, envisaged measures to address risks, guarantees, security measures and mechanisms to ensure data protection and demonstrate compliance with this law."

"Article 45 bis 7: The controller or processor must implement appropriate internal technical and organizational measures to protect personal data against accidental or unlawful destruction, loss, damage, unauthorized disclosure or access.

The controller or processor must ensure an appropriate level of protection against risks, particularly for processing of sensitive and biometric data, taking into account state of knowledge, implementation cost, nature, scope, context and purposes."

"Article 45 bis 8: In case of personal data breach, the controller must inform the National Authority within 5 days of becoming aware.

Late notification must indicate reasons for delay.

The processor must inform the controller immediately upon becoming aware of the breach.

Notification must include:
- Description of the breach nature
- Description of possible consequences
- Description of measures taken or proposed

Information may be provided progressively if unavailable simultaneously."

"Article 45 bis 9: The controller must document all personal data breaches, their effects and corrective measures. This documentation must enable the National Authority to verify compliance."

"Article 45 bis 10: If the breach is likely to result in high risk to rights and freedoms, the controller must inform the data subject in clear, simple terms with description of consequences.

The notification must contain information from Article 45 bis 8(4) and controller's contact details.

Notification may be delayed, limited or not made when necessary and proportionate to avoid obstructing prevention, detection, investigations, prosecutions, execution of sentences, or protecting national security, public safety, or rights and freedoms of others."

"Article 45 bis 11: The controller and processor cooperate with the National Authority and consult it before any processing that constitutes part of a new envisaged file, when the impact assessment indicates high risk if the controller does not take mitigating measures.

The Authority may establish a list of processing subject to its consultation."

Chapter 5 - Control

"Article 45 bis 12: The National Authority carries out verifications and examinations provided in this title and monitors compliance with data subject rights and freedoms.

The Authority designates one of its members to conduct all necessary verifications, examinations and useful steps with competent authorities.

In exercising its missions under this title, the Authority cannot interfere with any judicial procedure or judicial prerogatives."

Chapter 6 - Cross-Border Transfers

"Article 45 bis 13: The competent authority assesses in transfers to a foreign state or international organization the adequate protection level guaranteed, taking into account respect for human rights and fundamental freedoms, legal requirements, their applicability, security measures, and existence of a national data protection authority with sufficient power to enforce data protection rules in the following cases:
- When transfer is necessary for prevention or detection of offenses, investigations, inquiries, prosecutions, execution or application of sentences
- When data is transferred to a competent authority for these purposes
- Considering offense severity, purpose and protection level in the other country or organization

If guarantees are insufficient, the authority may transfer if necessary to:
- Protect vital interests of the data subject or another person
- Protect legitimate interests of the data subject
- Prevent an immediate and serious threat to public security
- In individual cases, for prevention or detection of offenses, investigations, prosecutions, execution of sentences or exercise of defense rights

Transferred data is retained for the agreed period and as necessary for the purposes."

"Article 45 bis 14: Personal data from a foreign country or international organization cannot be transferred to another state or organization unless the sending state or organization has previously accepted the transfer.

However, if prior authorization cannot be obtained in time, data may be transmitted without prior consent when necessary for fundamental state interests or to prevent a serious and immediate threat to public security.

The authority that originated the data is immediately informed.

The competent authority may request the National Authority's opinion before transfer."

Article 7: Articles 10 and 11 of Law No. 18-07 are repealed.

Article 8: This law shall be published in the Official Journal of the Democratic and Popular Republic of Algeria.

Done at Algiers, on July 24, 2025.
Abdelmadjid TEBBOUNE`
  }
];

export function searchLaws(query: string): Law[] {
  if (!query || query.trim().length === 0) {
    return [];
  }

  const searchTerms = query.toLowerCase().trim();
  
  return laws.filter(law => {
    return (
      law.title.toLowerCase().includes(searchTerms) ||
      law.number.toLowerCase().includes(searchTerms) ||
      law.description.toLowerCase().includes(searchTerms) ||
      law.category.toLowerCase().includes(searchTerms) ||
      law.keyProvisions.some(provision => provision.toLowerCase().includes(searchTerms))
    );
  });
}

export function getLawById(id: string): Law | undefined {
  return laws.find(law => law.id === id);
}