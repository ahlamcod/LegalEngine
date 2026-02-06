export interface Article {
  number: string;
  title?: string;
  content: string;
}

export interface Section {
  number?: string;
  title: string;
  articles: Article[];
}

export interface Chapter {
  number?: string;
  title: string;
  sections?: Section[];
  articles?: Article[];
}

export interface Title {
  number: string;
  title: string;
  chapters: Chapter[];
}

export interface Law {
  id: string;
  title: string;
  number: string;
  category: string;
  description: string;
  enacted: string;
  summary: string[];
  titles: Title[];
}

export const structuredLaws: Law[] = [
  {
    id: "law-18-07",
    title: "Protection of Personal Data",
    number: "Law 18-07",
    category: "Data Protection",
    description: "This law establishes the framework for the protection of individuals with regard to the processing of personal data in Algeria.",
    enacted: "June 10, 2018",
    summary: [
      "Defines personal data and establishes processing principles",
      "Creates the National Authority for Personal Data Protection (ANPDP)",
      "Establishes data subject rights and controller obligations",
      "Requires prior declaration or authorization for data processing",
      "Regulates cross-border data transfers",
      "Establishes criminal and administrative penalties for violations"
    ],
    titles: [
      {
        number: "Title I",
        title: "GENERAL PROVISIONS",
        chapters: [
          {
            title: "General Provisions",
            articles: [
              {
                number: "Article 1",
                content: "This law aims to establish rules for the protection of natural persons with regard to the processing of personal data."
              },
              {
                number: "Article 2",
                content: "The processing of personal data, regardless of its origin or form, must be carried out with respect for human dignity, privacy, public freedoms, and must not infringe upon the rights, honor, and reputation of individuals."
              },
              {
                number: "Article 3",
                title: "Definitions",
                content: `The following definitions apply:

• Personal data: any information, regardless of its medium, concerning an identified or identifiable natural person, directly or indirectly, particularly by reference to an identification number or to one or more elements specific to their physical, physiological, genetic, biometric, psychological, economic, cultural or social identity

• Data subject: any natural person whose personal data is subject to processing

• Processing: any operation or set of operations performed using automated or non-automated means applied to personal data, such as collection, recording, organization, storage, adaptation, modification, extraction, consultation, use, communication, dissemination, interconnection, locking, encryption, erasure or destruction

• Consent: any manifestation of will, with full knowledge, by which the data subject or their legal representative accepts that their personal data be subject to manual or electronic processing

• Sensitive data: personal data revealing racial or ethnic origin, political opinions, religious or philosophical beliefs, trade union membership, or relating to health including genetic data

• Data controller: natural or legal person, public or private, or any other entity that determines the purposes and means of data processing

• Processor: any person who processes personal data on behalf of the data controller`
              },
              {
                number: "Article 4",
                title: "Scope of Application",
                content: "This law applies to automated or non-automated processing of personal data when: 1) The data controller is established in Algeria, or 2) The controller uses means located in Algeria for processing purposes."
              },
              {
                number: "Article 5",
                title: "Health Data Processing",
                content: "Health data processing for research, studies, evaluation is subject to this law, except for individual medical follow-up and internal studies by treating physicians."
              },
              {
                number: "Article 6",
                title: "Exclusions",
                content: "The following are excluded from this law: 1) Personal or domestic activities not intended for third parties, 2) Data for national defense and security purposes, 3) Data for prevention, prosecution of offenses and judicial databases."
              }
            ]
          }
        ]
      },
      {
        number: "Title II",
        title: "FUNDAMENTAL PRINCIPLES OF DATA PROTECTION",
        chapters: [
          {
            number: "Chapter I",
            title: "Prior Consent and Data Quality",
            articles: [
              {
                number: "Article 7",
                title: "Consent Requirement",
                content: `Processing can only be carried out with express consent of the data subject. Consent is not required when processing is necessary for:
• Legal obligation
• Safeguarding life of the data subject
• Contract execution
• Public interest mission
• Legitimate interest pursued by the controller`
              },
              {
                number: "Article 8",
                title: "Children's Data",
                content: "Processing data concerning a child requires consent from their legal representative or court authorization. The judge may order processing without consent when the child's best interest requires it."
              },
              {
                number: "Article 9",
                title: "Data Quality Principles",
                content: `Personal data must be:
a) Processed lawfully and fairly
b) Collected for specified, explicit and legitimate purposes
c) Adequate, relevant and not excessive
d) Accurate, complete and updated
e) Retained only as long as necessary

The National Authority may authorize extended retention for historical, statistical or scientific purposes upon justified request.`
              },
              {
                number: "Article 10",
                title: "Processing of Criminal Data",
                content: "Data relating to offenses, penalties and security measures can only be processed by judicial authorities, public authorities, public service entities and legal auxiliaries within their legal powers. Processing must specify the controller, purpose, data subjects, recipients, data origin, and security measures."
              },
              {
                number: "Article 11",
                title: "Automated Decision-Making",
                content: "No judicial decision involving assessment of a person's behavior may be based solely on automated processing. No decision with legal effects may be based solely on automated profiling, except for contract-related decisions where the person can present observations."
              }
            ]
          },
          {
            number: "Chapter II",
            title: "Prior Procedures",
            sections: [
              {
                number: "Section I",
                title: "Declaration",
                articles: [
                  {
                    number: "Article 12",
                    content: "Any processing operation is subject to prior declaration or authorization by the National Authority."
                  },
                  {
                    number: "Article 13",
                    title: "Declaration Procedure",
                    content: "Prior declaration must be filed with the National Authority. A receipt is issued within 48 hours. Processing can begin upon receipt. Multiple processing with identical purposes may be covered by a single declaration."
                  },
                  {
                    number: "Article 14",
                    title: "Declaration Contents",
                    content: `Declaration must include:
1. Name and address of data controller
2. Nature, characteristics and purposes of processing
3. Categories of data subjects and data
4. Recipients of the data
5. Cross-border transfers
6. Retention period
7. Rights exercise procedures
8. Security measures
9. Interconnections and transfers to third parties

Any modification or deletion must be notified to the National Authority without delay.`
                  },
                  {
                    number: "Article 15",
                    title: "Simplified Declaration",
                    content: "The National Authority establishes lists of low-risk processing categories eligible for simplified declaration requiring only elements 1-6 of Article 14."
                  },
                  {
                    number: "Article 16",
                    title: "Public Register Exception",
                    content: "Public registers open to consultation are exempt from declaration but must designate a responsible person whose identity is public and notified to the National Authority."
                  }
                ]
              },
              {
                number: "Section II",
                title: "Authorization",
                articles: [
                  {
                    number: "Article 17",
                    title: "Authorization Requirement",
                    content: "When the National Authority determines that declared processing presents clear dangers to privacy and fundamental rights, it may subject it to prior authorization. The decision must be motivated and notified within 10 days of declaration."
                  },
                  {
                    number: "Article 18",
                    title: "Sensitive Data",
                    content: `Processing of sensitive data is prohibited. However, it may be authorized for compelling public interest, express consent, or legal provision. Exceptions include:
a) Defense of vital interests when person cannot consent
b) Non-profit organizations' legitimate activities concerning members
c) Publicly disclosed data with deducible consent
d) Legal rights defense
e) Medical purposes by qualified professionals (excluding genetic data processing)`
                  },
                  {
                    number: "Article 19",
                    title: "File Interconnection",
                    content: "Interconnection of files with different purposes, whether from public service entities or private persons, requires National Authority authorization. Interconnection must serve legal and legitimate objectives without discrimination or reduction of rights and freedoms."
                  },
                  {
                    number: "Article 20",
                    title: "Authorization Decision Timeline",
                    content: "The National Authority must render decisions within 2 months of request (extendable once for same duration). Failure to respond constitutes rejection."
                  },
                  {
                    number: "Article 21",
                    title: "Health Research Authorization",
                    content: "Health research, study or evaluation processing is authorized based on public interest assessment. The Authority may issue single authorization for multiple similar processing by the same applicant."
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        number: "Title III",
        title: "NATIONAL AUTHORITY FOR PERSONAL DATA PROTECTION",
        chapters: [
          {
            title: "Organization and Composition",
            articles: [
              {
                number: "Article 22",
                title: "Creation and Status",
                content: "An independent administrative authority for personal data protection is created, reporting to the President of the Republic, with legal personality, financial and administrative autonomy. Its headquarters is in Algiers."
              },
              {
                number: "Article 23",
                title: "Composition",
                content: `The National Authority comprises:
• 3 personalities including president chosen by the President of the Republic
• 3 magistrates from Supreme Court and Council of State
• 2 Parliament members (one from each chamber)
• Representative from National Human Rights Council
• Representatives from Defense, Foreign Affairs, Interior, Justice, Post/Telecommunications, Health, and Labor ministries

Members are chosen for their legal and/or technical competence and appointed for renewable 5-year terms.`
              },
              {
                number: "Article 24",
                title: "Oath",
                content: "Before installation, members take oath before Algiers Court: 'I swear by Almighty God to perform my duties as a member of the National Authority for Personal Data Protection with complete independence, neutrality, honor and integrity, and to maintain the confidentiality of deliberations.'"
              },
              {
                number: "Article 25",
                title: "Missions",
                content: `The Authority's missions include:
1. Issuing authorizations and receiving declarations
2. Informing persons of their rights and obligations
3. Advising on data processing
4. Receiving complaints and informing of follow-up
5. Authorizing cross-border transfers
6. Ordering modifications, closure or destruction of data
7. Proposing legislative improvements
8. Publishing decisions in the national register
9. International cooperation
10. Imposing administrative sanctions
11. Establishing standards
12. Developing codes of conduct

The Authority informs the prosecutor of facts constituting criminal offenses and submits an annual activity report to the President.`
              },
              {
                number: "Article 26",
                title: "Confidentiality and Protections",
                content: "Members must maintain secrecy of data and information even after leaving office. They cannot have direct or indirect interests in data processing enterprises. Members benefit from State protection against threats, insults and attacks related to their duties."
              },
              {
                number: "Article 27",
                title: "Executive Secretariat",
                content: "The Authority has an executive secretariat led by an executive secretary assisted by staff. They take oath before Algiers Court and are bound by confidentiality of information obtained in their duties."
              },
              {
                number: "Article 28",
                title: "National Register",
                content: `A national register of personal data protection records:
• Public authority files
• Private person files
• References to laws creating public files
• Declarations and authorizations
• Data necessary for rights exercise

Files solely for public registers are exempt but must record the responsible person's identity.`
              },
              {
                number: "Article 29",
                title: "Sectoral Regulations",
                content: "The Authority may establish regulations for specific domains including freedom of expression, health, employment, research, video surveillance, and ICT use."
              },
              {
                number: "Article 30",
                title: "Transmission Security",
                content: "The Authority may mandate encryption for network data circulation when risks to rights, freedoms and guarantees exist."
              }
            ]
          }
        ]
      },
      {
        number: "Title IV",
        title: "RIGHTS OF DATA SUBJECTS",
        chapters: [
          {
            number: "Chapter 1",
            title: "Right to Information",
            articles: [
              {
                number: "Article 32",
                title: "Information Obligation",
                content: `Before data collection, persons must be informed of:
• Controller identity and representative
• Processing purposes
• Recipients, response obligation and consequences, rights, and foreign transfers

For data not collected directly, information must be provided before recording or third-party communication, unless already known.

For open network collection, information is required unless the person knows data may circulate without security guarantees and be accessed by unauthorized third parties.`
              },
              {
                number: "Article 33",
                title: "Information Exceptions",
                content: `Information obligation does not apply when:
a) Informing proves impossible (e.g., statistical, historical, scientific purposes) - Authority must be notified
b) Processing is mandated by law
c) Processing is for exclusively journalistic, artistic or literary purposes`
              }
            ]
          },
          {
            number: "Chapter 2",
            title: "Right of Access",
            articles: [
              {
                number: "Article 34",
                title: "Access Rights",
                content: `Data subjects can obtain from the controller:
• Confirmation whether their data is being processed
• Processing purposes and data categories
• Recipients
• Communication of their data in intelligible form
• Available information about data origin

The controller may request reasonable response deadlines from the Authority and oppose manifestly abusive requests. The burden of proof for abuse lies with the controller.`
              }
            ]
          },
          {
            number: "Chapter 3",
            title: "Right to Rectification",
            articles: [
              {
                number: "Article 35",
                title: "Rectification Rights",
                content: `Data subjects can obtain free of charge:
a) Update, rectification, erasure or locking of non-compliant, incomplete or inaccurate data, or data whose processing is prohibited. The controller must rectify within 10 days without charge.

If refused or no response within 10 days, the person may request the Authority to investigate and order necessary rectifications. The person is informed of follow-up.

b) Notification to third-party recipients of any updates, rectifications, erasures or lockings, unless impossible.

Heirs may exercise these rights.`
              }
            ]
          },
          {
            number: "Chapter 4",
            title: "Right to Object",
            articles: [
              {
                number: "Article 36",
                title: "Opposition Rights",
                content: "Data subjects can object for legitimate reasons to their data being processed. They can object to use for prospecting purposes, particularly commercial, by current or future controllers. This does not apply when processing fulfills legal obligation or when objection right is expressly excluded by authorization."
              }
            ]
          },
          {
            number: "Chapter 5",
            title: "Prohibition of Direct Prospecting",
            articles: [
              {
                number: "Article 37",
                title: "Direct Prospecting Rules",
                content: `Direct prospecting via automated calls, fax or email using a person's coordinates without prior consent is prohibited.

Exception: prospecting by email is allowed if coordinates were collected during a sale or similar service, for analogous products/services, and the recipient can easily refuse at no cost (except transmission costs) both when coordinates are collected and with each prospecting message.

It is prohibited to:
• Send prospecting messages without valid contact details for refusal
• Conceal the sender's identity
• Mention misleading subject lines`
              }
            ]
          }
        ]
      },
      {
        number: "Title V",
        title: "OBLIGATIONS OF DATA CONTROLLERS",
        chapters: [
          {
            number: "Chapter 1",
            title: "Confidentiality and Security",
            articles: [
              {
                number: "Article 38",
                title: "Security Measures",
                content: "Controllers must implement appropriate technical and organizational measures to protect data against accidental or unlawful destruction, loss, alteration, unauthorized disclosure or access, particularly for network transmissions. Measures must ensure security level appropriate to risks and data sensitivity."
              },
              {
                number: "Article 39",
                title: "Processor Requirements",
                content: "When using processors, controllers must select those providing sufficient security guarantees. Processing must be governed by contract or legal act binding the processor to act only on controller instructions and respect Article 38 obligations. Contract elements regarding data protection and security must be written or in equivalent form."
              },
              {
                number: "Article 40",
                title: "Professional Secrecy",
                content: "Controllers and persons accessing personal data are bound by professional secrecy even after ceasing functions, under penalty of legal sanctions."
              },
              {
                number: "Article 41",
                title: "Access Restrictions",
                content: "Persons acting under controller or processor authority who access personal data can only process it on controller instructions, except for legal obligations."
              }
            ]
          },
          {
            number: "Chapter 2",
            title: "Electronic Certification and Signature",
            articles: [
              {
                number: "Article 42",
                title: "Certification Data Processing",
                content: "Without express consent, personal data collected by electronic certification service providers for certificate issuance and storage must be collected directly from the data subject and processed only for collection purposes."
              }
            ]
          },
          {
            number: "Chapter 3",
            title: "Electronic Communications",
            articles: [
              {
                number: "Article 43",
                title: "Data Breach Notification",
                content: "When processing on public electronic communication networks results in destruction, loss, alteration, unauthorized disclosure or access to personal data, the service provider must immediately notify the National Authority and the affected person if privacy may be affected. Notification to individuals is unnecessary if the Authority confirms appropriate protective measures were implemented. Providers must maintain an updated inventory of data breaches and remedial measures."
              }
            ]
          },
          {
            number: "Chapter 4",
            title: "Cross-Border Data Transfers",
            articles: [
              {
                number: "Article 44",
                title: "Transfer Requirements",
                content: `Controllers can only transfer personal data to foreign countries with National Authority authorization and if the country ensures sufficient protection of privacy and fundamental rights.

Assessment considers:
• Legal provisions in force
• Applicable security measures
• Processing characteristics (purposes, duration)
• Nature, origin and destination of data

Transfers that threaten public security or vital State interests are prohibited in all cases.`
              },
              {
                number: "Article 45",
                title: "Transfer Exceptions",
                content: `Transfers to countries without adequate protection are permitted when:
1. Data subject expressly consents
2. Transfer is necessary for:
   a) Safeguarding life
   b) Preserving public interest
   c) Legal rights defense
   d) Contract execution or pre-contractual measures
   e) Contract in data subject's interest
   f) International judicial assistance
   g) Medical diagnosis or treatment
3. Transfer pursuant to international agreement
4. Authorized by Authority if compliant with Article 2`
              }
            ]
          }
        ]
      },
      {
        number: "Title VI",
        title: "ADMINISTRATIVE AND CRIMINAL PROVISIONS",
        chapters: [
          {
            number: "Chapter 1",
            title: "Administrative Procedures",
            articles: [
              {
                number: "Article 46",
                title: "Administrative Sanctions",
                content: `Non-compliance results in:
• Warning
• Formal notice
• Temporary withdrawal (up to 1 year) or permanent withdrawal of receipt/authorization
• Fine

Decisions are subject to appeal to the Council of State.`
              },
              {
                number: "Article 47",
                title: "Administrative Fines",
                content: "The Authority imposes 500,000 DA fines for: refusing information, access, rectification or opposition rights (Articles 32, 34, 35, 36); or failing to notify per Articles 4, 14, 16. Repeat offenses incur criminal penalties per Article 64."
              },
              {
                number: "Article 48",
                title: "Emergency Withdrawal",
                content: "If processing threatens national security or public morals, the Authority may immediately withdraw the receipt or authorization."
              }
            ]
          },
          {
            number: "Chapter 2",
            title: "Procedural Rules",
            articles: [
              {
                number: "Article 49",
                title: "Investigation Powers",
                content: "The Authority can investigate in all premises except dwellings and access all data, information and documents. Professional secrecy cannot be invoked against the Authority."
              },
              {
                number: "Article 50",
                title: "Authorized Investigators",
                content: "Besides judicial police, other control agents designated by the Authority can investigate violations under prosecutor supervision."
              },
              {
                number: "Article 51",
                title: "Violation Reports",
                content: "Violations are recorded in reports transmitted without delay to the competent prosecutor."
              },
              {
                number: "Article 52",
                title: "Civil Remedies",
                content: "Rights holders claiming injury can seek conservatory measures from competent courts to stop violations or obtain compensation."
              },
              {
                number: "Article 53",
                title: "Jurisdiction",
                content: "Algerian courts have jurisdiction over violations committed abroad by Algerians or persons domiciled in Algeria, and per Criminal Procedure Code Article 588 rules."
              }
            ]
          },
          {
            number: "Chapter 3",
            title: "Criminal Provisions",
            articles: [
              {
                number: "Article 54",
                content: "Violation of Article 2 (dignity, privacy): 2-5 years imprisonment and 200,000-500,000 DA fine"
              },
              {
                number: "Article 55",
                content: "Processing without consent or despite legitimate opposition: 1-3 years and 100,000-300,000 DA fine"
              },
              {
                number: "Article 56",
                content: "Processing without declaration/authorization or false declarations or continuing despite withdrawal: 2-5 years and 200,000-500,000 DA fine"
              },
              {
                number: "Article 57",
                content: "Processing sensitive data without consent outside legal exceptions: 2-5 years and 200,000-500,000 DA fine"
              },
              {
                number: "Article 58",
                content: "Processing for unauthorized purposes: 6 months-1 year and 60,000-100,000 DA fine"
              },
              {
                number: "Article 59",
                content: "Fraudulent, unfair or illegal data collection: 1-3 years and 100,000-300,000 DA fine"
              },
              {
                number: "Article 60",
                content: "Allowing unauthorized access to personal data: 2-5 years and 200,000-500,000 DA fine"
              },
              {
                number: "Article 61",
                content: "Obstructing the Authority (opposing inspections, refusing information, concealing documents, providing false information): 6 months-2 years and 60,000-200,000 DA fine"
              },
              {
                number: "Article 62",
                content: "Breach of professional secrecy by Authority members/staff: penalties per Criminal Code Article 301"
              },
              {
                number: "Article 63",
                content: "Unauthorized access to national register: 1-3 years and 100,000-300,000 DA fine"
              },
              {
                number: "Article 64",
                content: "Refusing data subject rights without legitimate reason: 2 months-2 years and 20,000-200,000 DA fine"
              },
              {
                number: "Article 65",
                content: "Security violations (Articles 38-39) or excessive retention: 200,000-500,000 DA fine"
              },
              {
                number: "Article 66",
                content: "Failure to notify breaches per Article 43: 1-3 years and 100,000-300,000 DA fine"
              },
              {
                number: "Article 67",
                content: "Illegal cross-border transfers: 1-5 years and 500,000-1,000,000 DA fine"
              },
              {
                number: "Article 68",
                content: "Unauthorized storage of criminal data: 6 months-3 years and 60,000-300,000 DA fine"
              },
              {
                number: "Article 69",
                content: "Abusive or fraudulent use of data by controllers/processors/staff, including by negligence: 1-5 years and 100,000-500,000 DA fine"
              },
              {
                number: "Article 70",
                content: "Legal persons subject to Criminal Code provisions"
              },
              {
                number: "Article 71",
                content: "Additional penalties may apply per Criminal Code, including data erasure orders verified by Authority members/staff"
              },
              {
                number: "Article 72",
                content: "Confiscation of instrumentalities for reallocation or destruction at offender's expense"
              },
              {
                number: "Article 73",
                content: "Attempts punished same as completed offenses"
              },
              {
                number: "Article 74",
                content: "Repeat offenses punished at double"
              }
            ]
          }
        ]
      },
      {
        number: "Title VII",
        title: "TRANSITIONAL AND FINAL PROVISIONS",
        chapters: [
          {
            title: "Transitional Provisions",
            articles: [
              {
                number: "Article 75",
                content: "Persons conducting data processing activities at promulgation must comply within 1 year of Authority installation, under penalty of Article 56 sanctions."
              },
              {
                number: "Article 76",
                content: "This law shall be published in the Official Journal of the Democratic and Popular Republic of Algeria."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "law-25-11",
    title: "Amendment to Personal Data Protection Law",
    number: "Law 25-11",
    category: "Data Protection",
    description: "This law amends Law 18-07 by introducing new concepts, establishing data protection officers, and creating comprehensive framework for law enforcement data processing.",
    enacted: "July 24, 2025",
    summary: [
      "Introduces biometric data, profiling, pseudonymization concepts",
      "Mandates Data Protection Officers (DPO) for controllers and authorities",
      "Requires processing activity registers and operation logs",
      "Mandates data protection impact assessments for high-risk processing",
      "Creates framework for law enforcement data processing",
      "Requires data breach notification within 5 days"
    ],
    titles: [
      {
        number: "Title I",
        title: "INTRODUCTORY PROVISIONS",
        chapters: [
          {
            title: "Purpose and Amendments",
            articles: [
              {
                number: "Article 1",
                content: "This law aims to amend and supplement Law No. 18-07 of June 10, 2018 relating to the protection of individuals with regard to the processing of personal data."
              },
              {
                number: "Article 2",
                title: "New Definitions Added to Article 3",
                content: `The following definitions are added to Law 18-07:

• Biometric data: personal data resulting from specific technical processing relating to the physical, physiological or behavioral characteristics of a natural person, which allow or confirm their unique identification

• Profiling: any form of use of personal data to evaluate certain personal aspects relating to a natural person, particularly to analyze or predict elements concerning work performance, economic situation, health, personal preferences, interests, reliability, behavior, location or movements

• Pseudonymization: processing of personal data in such a way that they can no longer be attributed to a data subject without the use of additional information

• Competent authority: any public authority competent in prevention and detection of offenses, investigations, inquiries and prosecutions, execution and application of sentences, or any body exercising public force powers for these purposes

• Personal data breach: any breach of security leading to, accidentally or unlawfully, the destruction, loss, modification, unauthorized disclosure or access to personal data transmitted, stored or otherwise processed

• International organization: any entity and its affiliated bodies governed by public international law, or any other body created by agreement between States`
              },
              {
                number: "Article 2",
                title: "Amendment to Article 6 - Scope Exclusions",
                content: "Article 6 is amended. Excluded from this law: 1) Personal or domestic activities, 2) Data relating to national defense and security (previously 'for national defense and security purposes')."
              },
              {
                number: "Article 3",
                title: "New Article 27 bis - Regional Poles",
                content: "Law 18-07 is supplemented by Article 27 bis: The National Authority is equipped with regional poles responsible for control and audit with institutions and persons processing personal data."
              }
            ]
          }
        ]
      },
      {
        number: "Title II",
        title: "DATA PROTECTION OFFICERS",
        chapters: [
          {
            number: "Chapter I bis",
            title: "Data Protection Officer",
            articles: [
              {
                number: "Article 4",
                title: "New Chapter Added to Title V",
                content: "Title V of Law 18-07 is supplemented by Chapter I bis entitled 'Data Protection Officer', comprising Articles 41 bis and 41 bis 1."
              },
              {
                number: "Article 41 bis",
                title: "DPO Designation Requirement",
                content: `The data controller and the competent authority shall each designate a data protection officer, chosen based on professional qualities, particularly specialized knowledge of law and data protection practices.

Courts are exempt from this obligation when exercising their jurisdictional functions.

A single data protection officer may be designated for several competent authorities and data controllers, taking into account their organizational structure and size.

The data controller and competent authorities communicate to the National Authority the contact information of the data protection officer.`
              },
              {
                number: "Article 41 bis 1",
                title: "DPO Responsibilities",
                content: `The data protection officer is responsible for:

• Informing and advising the data controller and staff responsible for processing of their obligations under this law

• Monitoring compliance with this law and internal data protection procedures, including allocation of responsibilities, awareness and training of staff participating in processing operations and relevant audits

• Providing advice on request regarding data protection impact assessment and monitoring its implementation per Article 45 bis 6

The data protection officer is the focal point with the National Authority.`
              }
            ]
          }
        ]
      },
      {
        number: "Title III",
        title: "PROCESSING REGISTERS AND LOGS",
        chapters: [
          {
            number: "Chapter 1 bis 1",
            title: "Registers and Logs",
            articles: [
              {
                number: "Article 5",
                title: "New Chapter Added to Title V",
                content: "Title V of Law 18-07 is supplemented by Chapter 1 bis 1 entitled 'Processing Registers and Logs', comprising Articles 41 bis 2 and 41 bis 3."
              },
              {
                number: "Article 41 bis 2",
                title: "Processing Activity Register",
                content: `The data controller maintains a register of processing activities carried out under their responsibility, including:

• Names and contact details of the controller and their delegate
• Purposes and legal basis of the processing operation
• Categories of recipients to whom personal data has been or will be communicated, including recipients in other States or international organizations
• Description of categories of persons and personal data concerned
• Where possible, deadlines for partial or total erasure of personal data
• General description of technical and organizational security measures

The processor also maintains a register of processing activities carried out on behalf of the controller, including the processor's name and contact details, categories of processing performed, and where possible, general description of security measures.

Registers must be maintained in paper or electronic format and made available to the National Authority upon request.`
              },
              {
                number: "Article 41 bis 3",
                title: "Automated Operations Log",
                content: `The data controller and processor each maintain an automated log of personal data processing operations including at least: collection, registration, organization, storage, adaptation, modification, extraction, consultation, use, communication by transmission, dissemination or any other form of making available, interconnection, locking, encryption, erasure or destruction.

The operations log identifies:
• The reasons for operations
• Date and time of operations
• Where possible, the identity of the person who used, consulted or disclosed the data
• The identity of recipients

The log is made available to the National Authority upon request.

The operations log is used exclusively for:
• Verification of lawfulness of processing
• Internal control
• Guaranteeing data integrity and security
• Criminal proceedings

Conditions and modalities of application are set by regulation.`
              }
            ]
          }
        ]
      },
      {
        number: "Title IV",
        title: "LAW ENFORCEMENT DATA PROCESSING",
        chapters: [
          {
            number: "Chapter 1",
            title: "Fundamental Principles",
            articles: [
              {
                number: "Article 6",
                title: "New Title V bis Added",
                content: "Law 18-07 is supplemented by Title V bis entitled 'Processing of Personal Data for Prevention and Detection of Offenses, Investigations, Inquiries, Criminal Prosecutions, Execution and Application of Sentences', comprising Articles 45 bis to 45 bis 14."
              },
              {
                number: "Article 45 bis",
                title: "Authorized Law Enforcement Processing",
                content: `Processing of personal data for prevention and detection of offenses, investigations, inquiries, criminal prosecutions, execution and application of sentences may only be carried out by:

• Judicial authority
• Services and bodies legally authorized to investigate offenses and identify perpetrators, within their powers
• Legal auxiliaries, within their legal powers and for proportionate duration
• Prison administration services, within their powers

Processing must define:
• The controller
• Processing purpose
• Data subjects
• Recipients who may receive the data
• Data origin
• Security measures

Processing must respect Article 9(1) data quality principles.

Prior consent of the data subject is not required for processing under this title.

Data collected by competent authorities under this title can only be processed for law enforcement purposes. For other purposes, relevant legislative provisions apply.`
              },
              {
                number: "Article 45 bis 1",
                title: "Automated Decision Restrictions",
                content: `Judicial decisions requiring assessment of a person's behavior cannot be based solely on automated processing of personal data involving evaluation of personality aspects.

Any other decision producing legal effects cannot be taken solely on automated profiling.

Decisions taken in contract conclusion/execution context where the person has been able to present observations, or satisfying the person's requests, are not considered as based solely on automated processing.`
              },
              {
                number: "Article 45 bis 2",
                title: "Judicial Documents",
                content: "When personal data appears in an order, judgment, ruling or judicial file, relevant provisions of the Criminal Procedure Code must be taken into account."
              }
            ]
          },
          {
            number: "Chapter 2",
            title: "Controller Obligations",
            articles: [
              {
                number: "Article 45 bis 3",
                title: "Data Subject Categorization",
                content: `The data controller must, where possible, clearly distinguish data relating to categories of persons:

• Persons with serious reasons to believe they have committed or are about to commit an offense
• Persons convicted of an offense
• Victims or persons supposed to be victims of an offense
• Persons who may be called to testify in investigations or criminal proceedings or provide information about offenses

The controller must also maintain the registers required by Articles 41 bis 2 and 41 bis 3.`
              }
            ]
          },
          {
            number: "Chapter 3",
            title: "Rights of Data Subjects",
            articles: [
              {
                number: "Article 45 bis 4",
                title: "Limited Rights for Law Enforcement",
                content: `The data subject benefits from rights provided in Articles 32 (points 1, 2 and 3 of paragraph 1), 34 and 35.

However, these rights may be restricted, refused or delayed, in whole or in part, when necessary and proportionate to preserve fundamental rights and legitimate interests, in order to:

1. Avoid obstructing official or judicial investigations or procedures
2. Avoid obstructing prevention, detection, investigations, inquiries, prosecutions, execution or application of sentences
3. Protect public security or national security
4. Protect the rights and freedoms of others

The controller must inform the data subject in writing or electronically, as soon as possible, of any refusal, limitation or delay and their reasons, as well as the right to lodge a complaint with the National Authority or judicial recourse.

The obligation to inform per Article 34(1) may be waived if risks exist of not achieving objectives in paragraph 2.`
              },
              {
                number: "Article 45 bis 5",
                title: "Rights Exercise Through Authority",
                content: `The data subject may exercise rights under Article 45 bis 4 through the National Authority.

The controller must inform the data subject of this possibility.

The National Authority must inform the data subject that all necessary examinations and verifications have been carried out or of their right to judicial recourse.`
              }
            ]
          },
          {
            number: "Chapter 4",
            title: "Impact Assessment and Data Breaches",
            articles: [
              {
                number: "Article 45 bis 6",
                title: "Data Protection Impact Assessment",
                content: `When a type of processing, particularly using new technologies, is likely to result in high risks to the rights and freedoms of individuals, the controller must study, before processing, the impact of processing operations, taking into account nature, scope, context and objectives.

The study must include at least:
• General description of processing operations to be performed
• Risk assessment for rights and freedoms of data subjects
• Envisaged measures to address risks
• Guarantees, security measures and mechanisms to ensure data protection and demonstrate compliance with this law, considering rights and legitimate interests of data subjects and others`
              },
              {
                number: "Article 45 bis 7",
                title: "Security Measures",
                content: `The controller or processor must implement appropriate internal technical and organizational measures to protect personal data against accidental or unlawful destruction, loss, damage, unauthorized disclosure or access, particularly for network transmissions.

The controller or processor must ensure an appropriate security level against risks, particularly for sensitive and biometric data processing, taking into account:
• State of knowledge
• Implementation cost
• Processing nature, scope, context and purposes`
              },
              {
                number: "Article 45 bis 8",
                title: "Data Breach Notification to Authority",
                content: `In case of personal data breach, the controller must inform the National Authority within 5 days of becoming aware.

Late notification must indicate reasons for delay.

The processor must inform the controller immediately upon becoming aware of the breach.

Notification must include at least:
• Description of the breach nature
• Description of possible consequences
• Description of measures taken or proposed to alleviate negative consequences

Information may be provided progressively if unavailable simultaneously.`
              },
              {
                number: "Article 45 bis 9",
                title: "Breach Documentation",
                content: "The controller must document all personal data breaches, their effects and corrective measures. This documentation must include information enabling the National Authority to verify compliance with these provisions."
              },
              {
                number: "Article 45 bis 10",
                title: "Notification to Data Subjects",
                content: `If the breach is likely to result in high risk to rights and freedoms, the controller must inform the data subject in clear, simple terms with description of consequences.

Notification must contain Article 45 bis 8(4) information and controller's contact details.

Notification may be delayed, limited or not made when necessary and proportionate to:
• Avoid obstructing prevention, detection, investigations, inquiries, prosecutions, execution or application of sentences
• Protect national security or public safety
• Protect rights and freedoms of persons

This is without prejudice to fundamental legitimate rights and freedoms.`
              },
              {
                number: "Article 45 bis 11",
                title: "Prior Consultation Requirement",
                content: `The controller and processor cooperate with the National Authority and consult it before any processing that constitutes part of a new envisaged file, when:

• The impact assessment per Article 45 bis 6 indicates high risk if the controller does not take mitigating measures
• Processing presents high risk to rights and freedoms considering mechanisms or technologies used

The Authority may establish a list of processing subject to its consultation.`
              }
            ]
          },
          {
            number: "Chapter 5",
            title: "Control",
            articles: [
              {
                number: "Article 45 bis 12",
                title: "Authority Control Powers",
                content: `The National Authority carries out verifications and examinations provided in this title and monitors compliance with data subject rights and freedoms.

The Authority designates one of its members to conduct all necessary verifications, examinations and useful steps with competent authorities.

In exercising its missions under this title, the Authority cannot interfere with any judicial procedure or judicial prerogatives.`
              }
            ]
          },
          {
            number: "Chapter 6",
            title: "Cross-Border Transfers",
            articles: [
              {
                number: "Article 45 bis 13",
                title: "Law Enforcement Data Transfers",
                content: `The competent authority assesses in transfers to a foreign state or international organization the adequate protection level guaranteed, taking into account:
• Respect for human rights and fundamental freedoms
• Legal requirements in force and their applicability
• Applicable security measures
• Existence of a national data protection authority with sufficient power to enforce rules

This applies when:
• Transfer is necessary for prevention, detection, investigations, inquiries, prosecutions, execution or application of sentences
• Data is transferred to a competent authority for these purposes
• Considering offense severity, purpose and protection level in recipient country/organization

If guarantees are insufficient, the authority may transfer if necessary to:
• Protect vital interests of the data subject or another person
• Protect legitimate interests of the data subject
• Prevent an immediate and serious threat to public security
• In individual cases, for prevention, detection, investigations, prosecutions, execution of sentences or exercise of defense rights

Transferred data is retained for the agreed period and as necessary for the purposes.`
              },
              {
                number: "Article 45 bis 14",
                title: "Onward Transfers",
                content: `Personal data from a foreign country or international organization cannot be transferred to another state or organization unless the sending state or organization has previously accepted the transfer.

However, if prior authorization cannot be obtained in time, data may be transmitted without prior consent when necessary for:
• Fundamental state interests
• Preventing a serious and immediate threat to public security of the concerned state or another state

The authority that originated the data is immediately informed.

The competent authority may request the National Authority's opinion before transfer.`
              }
            ]
          }
        ]
      },
      {
        number: "Title V",
        title: "FINAL PROVISIONS",
        chapters: [
          {
            title: "Repeals and Publication",
            articles: [
              {
                number: "Article 7",
                title: "Repealed Provisions",
                content: "Articles 10 and 11 of Law No. 18-07 of June 10, 2018 relating to the protection of individuals with regard to the processing of personal data are repealed."
              },
              {
                number: "Article 8",
                title: "Publication",
                content: "This law shall be published in the Official Journal of the Democratic and Popular Republic of Algeria. Done at Algiers, on July 24, 2025. Abdelmadjid TEBBOUNE."
              }
            ]
          }
        ]
      }
    ]
  }
];

export interface SearchResult {
  law: Law;
  matchType: "law" | "title" | "chapter" | "section" | "article";
  matchedItem: {
    title?: Title;
    chapter?: Chapter;
    section?: Section;
    article?: Article;
  };
  context: string;
}

export function searchStructuredLaws(query: string): SearchResult[] {
  if (!query || query.trim().length === 0) {
    return [];
  }

  const searchTerms = query.toLowerCase().trim();
  const results: SearchResult[] = [];

  structuredLaws.forEach((law) => {
    // Search in law-level information
    if (
      law.title.toLowerCase().includes(searchTerms) ||
      law.number.toLowerCase().includes(searchTerms) ||
      law.description.toLowerCase().includes(searchTerms) ||
      law.summary.some(s => s.toLowerCase().includes(searchTerms))
    ) {
      results.push({
        law,
        matchType: "law",
        matchedItem: {},
        context: law.description
      });
    }

    // Search in titles, chapters, sections, and articles
    law.titles.forEach((title) => {
      // Search in title
      if (
        title.title.toLowerCase().includes(searchTerms) ||
        title.number.toLowerCase().includes(searchTerms)
      ) {
        results.push({
          law,
          matchType: "title",
          matchedItem: { title },
          context: `${title.number}: ${title.title}`
        });
      }

      title.chapters.forEach((chapter) => {
        // Search in chapter
        if (
          chapter.title.toLowerCase().includes(searchTerms) ||
          (chapter.number && chapter.number.toLowerCase().includes(searchTerms))
        ) {
          results.push({
            law,
            matchType: "chapter",
            matchedItem: { title, chapter },
            context: `${title.number} > ${chapter.number || ''} ${chapter.title}`
          });
        }

        // Search in sections
        if (chapter.sections) {
          chapter.sections.forEach((section) => {
            if (
              section.title.toLowerCase().includes(searchTerms) ||
              (section.number && section.number.toLowerCase().includes(searchTerms))
            ) {
              results.push({
                law,
                matchType: "section",
                matchedItem: { title, chapter, section },
                context: `${title.number} > ${chapter.number || chapter.title} > ${section.number || ''} ${section.title}`
              });
            }

            // Search in section articles
            section.articles.forEach((article) => {
              if (
                article.number.toLowerCase().includes(searchTerms) ||
                (article.title && article.title.toLowerCase().includes(searchTerms)) ||
                article.content.toLowerCase().includes(searchTerms)
              ) {
                results.push({
                  law,
                  matchType: "article",
                  matchedItem: { title, chapter, section, article },
                  context: `${article.number}${article.title ? ': ' + article.title : ''}`
                });
              }
            });
          });
        }

        // Search in chapter articles
        if (chapter.articles) {
          chapter.articles.forEach((article) => {
            if (
              article.number.toLowerCase().includes(searchTerms) ||
              (article.title && article.title.toLowerCase().includes(searchTerms)) ||
              article.content.toLowerCase().includes(searchTerms)
            ) {
              results.push({
                law,
                matchType: "article",
                matchedItem: { title, chapter, article },
                context: `${article.number}${article.title ? ': ' + article.title : ''}`
              });
            }
          });
        }
      });
    });
  });

  return results;
}

export function getLawById(id: string): Law | undefined {
  return structuredLaws.find(law => law.id === id);
}
