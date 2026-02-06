// Database setup and seed data for Algerian Laws
// This file contains the initial data structure and seeding functions

import { SupabaseClient } from 'npm:@supabase/supabase-js@2';
import { enrichedArticles, enrichedArticlesLaw2511, EnrichedArticleData } from './articles-enriched-data.ts';

export async function setupDatabase(supabase: SupabaseClient) {
  console.log('Setting up database tables...');

  // The database tables will be created using the KV store since we cannot run DDL
  // We'll use a structured key naming convention:
  // law:{lawId}
  // title:{lawId}:{titleId}
  // chapter:{lawId}:{titleId}:{chapterId}
  // section:{lawId}:{titleId}:{chapterId}:{sectionId}
  // article:{lawId}:{titleId}:{chapterId}:{articleId}
  // enriched-article:{lawId}:{articleId}  (NEW: for enriched data)

  console.log('Database structure ready using KV store');
}

export interface LawData {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  enacted: string;
  summary: string[];
  explanation: string;
}

export interface TitleData {
  id: string;
  lawId: string;
  number: string;
  title: string;
  explanation: string;
}

export interface ChapterData {
  id: string;
  lawId: string;
  titleId: string;
  number: string | null;
  title: string;
  explanation: string;
}

export interface SectionData {
  id: string;
  lawId: string;
  titleId: string;
  chapterId: string;
  number: string | null;
  title: string;
  explanation: string;
}

export interface ArticleData {
  id: string;
  lawId: string;
  titleId: string;
  chapterId: string;
  sectionId: string | null;
  number: string;
  articleTitle: string | null;
  content: string;
  explanation: string;
  keywords: string[];
  // NEW: Enriched fields
  page?: string;
  gdprMapping?: {
    chapter: string;
    article: string;
    content: string;
  };
  controlType?: string;
  cybercrimeRisk?: string;
}

// Law 18-07 Data
export const law1807: LawData = {
  id: 'law-18-07',
  number: 'Law 18-07',
  title: 'Protection of Personal Data',
  category: 'Data Protection',
  description: 'This foundational law establishes the comprehensive framework for protecting individuals regarding personal data processing in Algeria.',
  enacted: 'June 10, 2018',
  summary: [
    'Establishes fundamental rights for data subjects',
    'Creates the National Authority for Personal Data Protection (ANPDP)',
    'Requires prior consent for most data processing',
    'Mandates security and confidentiality measures',
    'Restricts cross-border data transfers',
    'Establishes criminal and administrative penalties'
  ],
  explanation: `Law 18-07 is Algeria's primary data protection legislation, enacted on June 10, 2018. This law represents Algeria's commitment to protecting individual privacy rights in the digital age.

**Key Objectives:**
- Protect human dignity and privacy in data processing
- Establish clear rules for lawful data collection and use
- Create an independent oversight authority
- Balance individual rights with legitimate business and government needs
- Align with international data protection standards

**Who Does It Apply To?**
- Any organization (public or private) processing personal data in Algeria
- Foreign organizations using means located in Algeria for data processing
- Both automated and manual data processing systems

**What It Regulates:**
- Collection, storage, and use of personal information
- Processing of sensitive data (health, religion, political opinions, etc.)
- Cross-border data transfers
- Rights of individuals regarding their data
- Obligations of data controllers and processors

This law is fundamental for any business, government agency, or organization handling personal information of individuals in Algeria.`
};

// Law 25-11 Data
export const law2511: LawData = {
  id: 'law-25-11',
  number: 'Law 25-11',
  title: 'Amendment to Personal Data Protection Law',
  category: 'Data Protection',
  description: 'This amendment modernizes Law 18-07 by introducing new concepts, creating the DPO role, and establishing special rules for law enforcement data processing.',
  enacted: 'July 24, 2025',
  summary: [
    'Introduces modern concepts: biometric data, profiling, pseudonymization',
    'Mandates Data Protection Officers (DPOs) for controllers and authorities',
    'Requires processing registers and operation logs',
    'Establishes data protection impact assessments',
    'Creates comprehensive law enforcement processing framework',
    'Strengthens data breach notification requirements'
  ],
  explanation: `Law 25-11, enacted on July 24, 2025, significantly updates Algeria's data protection framework to address modern challenges and technologies.

**Major Updates:**

1. **New Technologies Addressed:**
   - Biometric data (fingerprints, facial recognition, etc.)
   - Automated profiling and decision-making
   - Pseudonymization techniques for data protection

2. **Data Protection Officer (DPO):**
   - Organizations must designate a qualified DPO
   - DPO serves as contact point with the National Authority
   - Responsible for monitoring compliance and advising on data protection

3. **Enhanced Accountability:**
   - Mandatory processing activity registers
   - Automated logs of all data operations
   - Documentation requirements for security measures

4. **Law Enforcement Framework:**
   - Special rules for police, prosecutors, and courts
   - Balances security needs with individual rights
   - Regulates criminal database management

5. **Risk-Based Approach:**
   - Impact assessments required for high-risk processing
   - Stricter rules for sensitive and biometric data
   - Enhanced breach notification (within 5 days to Authority)

This amendment brings Algeria's data protection law closer to international standards like the EU's GDPR while addressing local law enforcement needs.`
};

// Sample detailed article explanations
export const sampleArticleExplanations: Record<string, string> = {
  'article-1': `Article 1 establishes the fundamental purpose of this law: protecting natural persons (individuals) in the context of personal data processing.

**What This Means:**
- The law focuses on protecting real people, not companies or organizations
- Protection applies whenever someone's personal information is collected, stored, or used
- This is a human rights-focused law, centered on privacy and dignity

**Why It Matters:**
This article sets the tone for the entire law - it's about protecting people's privacy rights in an increasingly digital world where personal information is constantly being collected and processed.`,

  'article-2': `Article 2 establishes the core principle that data processing must respect human dignity, privacy, and public freedoms.

**Key Principles:**
- Human dignity must be respected (data can't be used in degrading ways)
- Privacy is a fundamental right to be protected
- Public freedoms cannot be infringed
- Personal honor and reputation must be protected

**Practical Impact:**
- Data can't be processed in ways that humiliate or degrade people
- Processing must consider privacy rights at every stage
- Reputational harm from data misuse is prohibited
- These principles apply regardless of processing method or purpose

**Examples of Violations:**
- Using data to publicly shame individuals
- Processing data in ways that expose private medical conditions
- Discriminatory profiling based on protected characteristics
- Publishing personal data that damages reputation without legal basis`,

  'article-7': `Article 7 establishes the fundamental consent requirement - one of the most important provisions in the law.

**General Rule:**
Personal data can only be processed with the express consent of the person concerned.

**Exceptions (Consent NOT Required When):**
1. **Legal Obligation** - Law requires the processing
2. **Vital Interests** - Necessary to save someone's life
3. **Contract Performance** - Required to fulfill a contract with the person
4. **Public Interest** - Necessary for a public interest mission
5. **Legitimate Interest** - Controller has legitimate interest (balanced against individual's rights)

**What "Express Consent" Means:**
- Must be clear and affirmative action
- Can't be implied from silence or pre-ticked boxes
- Must be freely given (no coercion)
- Must be informed (person knows what they're consenting to)
- Can be withdrawn at any time

**Practical Examples:**

✅ **Valid Consent:**
- Clicking "I agree" after reading a clear privacy notice
- Signing a form specifically authorizing data use
- Verbally confirming consent after being fully informed

❌ **Invalid Consent:**
- Pre-ticked boxes that users don't actively select
- Consent bundled with unrelated terms
- Consent obtained through deception
- Consent as condition for unrelated services

**For Businesses:**
You must be able to prove that consent was obtained and can show when, how, and what was consented to.`,

  'article-18': `Article 18 addresses the most sensitive types of personal data - information that could lead to discrimination or harm.

**What is "Sensitive Data"?**
Data revealing:
- Racial or ethnic origin
- Political opinions
- Religious or philosophical beliefs
- Trade union membership
- Health information (including genetic data)

**General Rule: PROHIBITED**
Processing sensitive data is banned by default.

**Exceptions (When It May Be Allowed):**

1. **With Authorization** from the National Authority for compelling public interest
2. **Express Consent** - Person explicitly agrees
3. **Legal Provision** - Specific law permits it
4. **Vital Interests** - Necessary to save a life when person can't consent
5. **Non-Profit Activities** - Legitimate activities of foundations, associations (members only)
6. **Made Public** - Person voluntarily made the data public
7. **Legal Defense** - Necessary to establish or defend legal rights
8. **Medical Purposes** - By qualified medical professionals for treatment

**Why These Rules Exist:**
Sensitive data can lead to:
- Discrimination in employment, housing, services
- Social stigma or persecution
- Privacy violations with serious consequences
- Misuse by authorities or private parties

**Examples:**

✅ **Permitted:**
- Hospital processing patient health records for treatment
- Non-profit religious organization maintaining member directory (with consent)
- Court processing criminal history for sentencing
- Research with express consent and ethical approval

❌ **Prohibited:**
- Employer collecting employees' religious beliefs without valid reason
- Marketing company buying political affiliation data
- Landlord requiring HIV test results from tenants
- Social media company inferring and using health conditions

**Special Note on Genetic Data:**
Even medical processing of genetic data is restricted - only authorized medical/biological professionals can process it for preventive medicine or treatment.`,

  'article-32': `Article 32 establishes the right to information - people must be told when their data is being collected.

**When Does This Apply?**
Before collecting someone's personal data, you must inform them.

**What Information Must Be Provided:**

1. **Identity of Data Controller** - Who is collecting the data
2. **Representative** - If controller has a representative
3. **Processing Purposes** - Why the data is being collected
4. **Recipients** - Who will receive the data
5. **Obligation to Respond** - Whether providing data is mandatory
6. **Consequences** - What happens if they don't provide data
7. **Rights** - Their access, rectification, opposition rights
8. **Foreign Transfers** - If data will be sent abroad

**How to Provide Information:**
- Clear, accessible language (no legal jargon)
- Before or at time of collection
- In writing or displayed clearly (e.g., privacy notice, signs)
- Proactive (don't wait for questions)

**Special Case - Indirect Collection:**
If you get data from a source other than the person (e.g., from another company, public records):
- Still must inform the person
- Must inform BEFORE recording data or before giving it to third parties
- Exception: If the person already knows

**Open Networks (Internet):**
When collecting data via websites or apps:
- Must inform users that data may circulate without security
- Must warn that unauthorized parties might access it
- Unless the person already knows these risks

**Practical Examples:**

✅ **Good Practice:**
- Website with clear, visible privacy policy before data entry
- Hospital providing privacy notice before treatment
- Store displaying sign about CCTV and data use
- HR explaining data use during job application

❌ **Violations:**
- Hidden cameras without notification
- Collecting email addresses without privacy notice
- Getting data from third party without informing subjects
- Unclear or overly complex privacy policies

**For Organizations:**
Keep records of how and when you informed people. This is crucial for proving compliance if questioned.`,

  'article-41-bis': `Article 41 bis (added by Law 25-11) creates the Data Protection Officer (DPO) requirement - a key accountability mechanism.

**Who Must Designate a DPO?**
1. Data controllers (organizations processing data)
2. Competent authorities (law enforcement, prosecutors, etc.)

**Exception:**
Courts don't need a DPO when performing judicial functions.

**Shared DPOs:**
Multiple organizations can share one DPO if their:
- Organizational structure allows it
- Size makes it reasonable

**DPO Qualifications:**
Must be chosen based on:
- Professional qualities
- Specialized knowledge of data protection law
- Understanding of data protection practices
- Ability to fulfill duties independently

**Reporting and Independence:**
- Reports to highest management level
- Must be independent (no conflicts of interest)
- Cannot be dismissed for performing DPO duties
- Contact details must be given to National Authority

**Why This Matters:**

**For Organizations:**
- Demonstrates commitment to data protection
- Internal expert on compliance
- Point of contact for authorities
- Reduces risk of violations and penalties

**For Individuals:**
- Clear point of contact for privacy concerns
- Expert oversight of data protection
- Improved accountability

**Practical Implementation:**

✅ **Good DPO Selection:**
- Lawyer with privacy law expertise
- IT professional with security and compliance background
- Former data protection authority employee
- Consultant specializing in data protection

❌ **Poor DPO Selection:**
- Someone with competing roles (e.g., marketing director)
- Person without necessary training
- External firm with conflicts of interest
- Symbolic appointment without real authority

**Cost Considerations:**
- Can be internal employee or external consultant
- Full-time or part-time depending on organization size
- Investment in compliance reduces penalty risks
- Shared DPO arrangements can reduce costs

This requirement aligns Algeria with international best practices and creates a professional role focused on protecting privacy rights.`,

  'article-45-bis-8': `Article 45 bis 8 (added by Law 25-11) establishes strict data breach notification requirements.

**What is a Data Breach?**
Any security incident leading to:
- Destruction of personal data
- Loss of personal data
- Modification (unauthorized changes)
- Unauthorized disclosure
- Unauthorized access

Can be accidental OR deliberate.

**Notification Timeline:**
Controller must inform National Authority within **5 DAYS** of becoming aware of the breach.

**If Late:**
Must explain reasons for delay.

**Processor Responsibility:**
If a processor (not controller) discovers breach:
- Must inform the controller IMMEDIATELY
- Controller then has 5 days to notify Authority

**What Must Be Reported:**

1. **Nature of Breach**
   - What happened (hack, loss, theft, etc.)
   - Type of data affected
   - How it occurred

2. **Possible Consequences**
   - How many people affected
   - Types of harm that could result
   - Severity assessment

3. **Remedial Measures**
   - Steps already taken
   - Proposed future actions
   - How to prevent recurrence

**Progressive Disclosure:**
If you don't have all information immediately, you can report in stages.

**Examples of Reportable Breaches:**

🚨 **Must Report:**
- Ransomware attack encrypting customer database
- Employee losing laptop with unencrypted HR records
- Hacker accessing medical records
- Accidental email sending data to wrong recipients
- Database backup stolen
- Website vulnerability exposing user data

**Why 5 Days?**
- Fast response prevents further harm
- Authority can coordinate response
- Affected individuals can be warned quickly
- Investigation can begin while evidence fresh

**Consequences of Not Reporting:**
- Criminal penalties (1-3 years imprisonment)
- Fines (100,000-300,000 DA)
- Administrative sanctions
- Reputational damage
- Civil liability for damages

**Best Practices:**

✅ **Preparation:**
- Have incident response plan ready
- Know who makes the notification
- Template reports prepared
- Contact details for Authority
- Regular drills and training

✅ **Response:**
- Document everything immediately
- Preserve evidence
- Assess scope quickly
- Don't wait for perfect information
- Communicate clearly with Authority

**Relationship to Individual Notification:**
Separate from this, Article 45 bis 10 requires notifying affected individuals if the breach creates "high risk" to their rights and freedoms. That's in addition to notifying the Authority.

This is one of the strictest requirements in the law - treat data breaches as emergencies requiring immediate action.`
};

// Export function to seed all data
export async function seedLawsData(supabase: SupabaseClient, kvStore: any) {
  console.log('Seeding laws data...');
  
  try {
    // Store Law 18-07
    await kvStore.set('law:law-18-07', law1807);
    
    // Store Law 25-11
    await kvStore.set('law:law-25-11', law2511);
    
    // Store sample article explanations
    for (const [key, explanation] of Object.entries(sampleArticleExplanations)) {
      await kvStore.set(`explanation:${key}`, explanation);
    }
    
    // Store enriched articles for Law 18-07
    for (const article of enrichedArticles) {
      await kvStore.set(`enriched-article:law-18-07:${article.id}`, article);
    }
    
    // Store enriched articles for Law 25-11
    for (const article of enrichedArticlesLaw2511) {
      await kvStore.set(`enriched-article:law-25-11:${article.id}`, article);
    }
    
    console.log('Laws data seeded successfully');
    return { success: true };
  } catch (error) {
    console.error('Error seeding data:', error);
    return { success: false, error };
  }
}