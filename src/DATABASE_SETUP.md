# LegalEngine Database Setup Guide

## Overview

Your LegalEngine website now has a fully integrated Supabase backend with a relational database structure storing Algerian data protection laws with detailed explanations.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────────┐  │
│  │  Search UI   │  │  Laws Page   │  │  Details Modal      │  │
│  └──────────────┘  └──────────────┘  └─────────────────────┘  │
│         │                 │                     │               │
│         └─────────────────┴─────────────────────┘               │
│                           │                                     │
│                    ┌──────▼──────┐                             │
│                    │  API Utils  │                             │
│                    └──────┬──────┘                             │
└───────────────────────────┼─────────────────────────────────────┘
                            │
                    HTTP/JSON │
                            │
┌───────────────────────────▼─────────────────────────────────────┐
│                    BACKEND (Supabase Edge Function)              │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                     Hono Server                          │  │
│  │  ┌────────────┐  ┌────────────┐  ┌───────────────────┐ │  │
│  │  │ GET /laws  │  │ POST /search│  │ GET /articles/:id │ │  │
│  │  └────────────┘  └────────────┘  └───────────────────┘ │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           │                                     │
│                    ┌──────▼──────┐                             │
│                    │  KV Store   │                             │
│                    └──────┬──────┘                             │
└───────────────────────────┼─────────────────────────────────────┘
                            │
                    ┌───────▼────────┐
                    │ Supabase KV DB │
                    │  (Key-Value)   │
                    └────────────────┘
```

---

## Database Structure

### Key Naming Convention

We use a hierarchical key structure in the KV store:

```
law:{lawId}                                    # Law metadata
title:{lawId}:{titleId}                        # Title within a law
chapter:{lawId}:{titleId}:{chapterId}          # Chapter within a title
section:{lawId}:{titleId}:{chapterId}:{sectionId}  # Section within a chapter
article:{lawId}:{titleId}:{chapterId}:{articleId}  # Article
explanation:{itemId}                           # Detailed explanation for any item
```

### Data Models

#### Law
```typescript
{
  id: string;              // "law-18-07"
  number: string;          // "Law 18-07"
  title: string;           // "Protection of Personal Data"
  category: string;        // "Data Protection"
  description: string;     // Brief overview
  enacted: string;         // "June 10, 2018"
  summary: string[];       // Array of key points
  explanation: string;     // Detailed plain-language explanation
}
```

#### Title
```typescript
{
  id: string;
  lawId: string;           // Links to parent law
  number: string;          // "Title I"
  title: string;           // "GENERAL PROVISIONS"
  explanation: string;     // What this title covers
}
```

#### Chapter
```typescript
{
  id: string;
  lawId: string;
  titleId: string;
  number: string | null;   // "Chapter I" or null
  title: string;
  explanation: string;
}
```

#### Article
```typescript
{
  id: string;
  lawId: string;
  titleId: string;
  chapterId: string;
  sectionId: string | null;
  number: string;          // "Article 7"
  articleTitle: string | null;  // Optional article title
  content: string;         // Legal text
  explanation: string;     // Plain language explanation
  keywords: string[];      // For search ["consent", "permission", "data protection"]
}
```

---

## API Endpoints

### Base URL
```
https://{projectId}.supabase.co/functions/v1/make-server-07d2a674
```

### Authentication
All requests require:
```typescript
headers: {
  'Authorization': `Bearer ${publicAnonKey}`,
  'Content-Type': 'application/json'
}
```

### Available Endpoints

#### Initialize Database
```http
POST /init-database
```
Seeds the database with all laws and explanations. Run this once when app first loads.

**Response:**
```json
{
  "success": true,
  "message": "Database initialized and seeded successfully",
  "result": { ... }
}
```

---

#### Get All Laws
```http
GET /laws
```

**Response:**
```json
{
  "success": true,
  "laws": [
    {
      "id": "law-18-07",
      "number": "Law 18-07",
      "title": "Protection of Personal Data",
      ...
    },
    ...
  ]
}
```

---

#### Get Specific Law
```http
GET /laws/:id
```

**Example:** `GET /laws/law-18-07`

**Response:**
```json
{
  "success": true,
  "law": {
    "id": "law-18-07",
    "number": "Law 18-07",
    "explanation": "Law 18-07 is Algeria's primary data protection legislation...",
    ...
  }
}
```

---

#### Get Explanation
```http
GET /explanations/:itemId
```

**Example:** `GET /explanations/article-7`

**Response:**
```json
{
  "success": true,
  "explanation": "Article 7 establishes the fundamental consent requirement..."
}
```

---

#### Search Laws
```http
POST /search
```

**Request Body:**
```json
{
  "query": "consent"
}
```

**Response:**
```json
{
  "success": true,
  "results": [
    {
      "type": "article",
      "data": {
        "number": "Article 7",
        "content": "Processing can only be carried out...",
        "explanation": "Article 7 establishes...",
        ...
      },
      "matchType": "article"
    },
    ...
  ]
}
```

---

## Frontend Integration

### API Utilities (`/utils/api.ts`)

```typescript
import { initializeDatabase, getAllLaws, searchLaws, getExplanation } from './utils/api';

// Initialize database on app start
const result = await initializeDatabase();

// Get all laws
const { data: laws } = await getAllLaws();

// Search
const { data: results } = await searchLaws("consent");

// Get explanation
const { data: explanation } = await getExplanation("article-7");
```

### Database Initializer Component

The app shows a loading screen on first load while seeding the database:

```tsx
<DatabaseInitializer onComplete={() => setDatabaseReady(true)} />
```

This component:
- Automatically calls `/init-database` endpoint
- Shows loading animation
- Seeds all laws and explanations
- Notifies when ready

---

## Current Database Content

### Law 18-07 (June 10, 2018)
**Protection of Personal Data**

- 7 Titles
- Multiple Chapters
- 76+ Articles
- Full legal text in English
- Detailed explanations for key articles

**Sample Explained Articles:**
- Article 1 - Purpose of the Law
- Article 2 - Core Principles  
- Article 7 - Consent Requirement ⭐
- Article 9 - Data Quality Principles ⭐
- Article 11 - Automated Decision-Making Ban ⭐
- Article 18 - Sensitive Data Ban ⭐
- Article 32 - Information Obligation ⭐
- Article 34 - Access Rights ⭐
- Article 35 - Rectification Rights ⭐
- Article 37 - Anti-Spam Rules ⭐
- Article 38 - Security Measures ⭐

### Law 25-11 (July 24, 2025)
**Amendment to Personal Data Protection Law**

- 5 Titles  
- New definitions (biometric data, profiling, pseudonymization)
- DPO requirements
- Processing registers and logs
- Law enforcement framework
- Breach notification rules

**Sample Explained Articles:**
- Article 41 bis - DPO Requirement ⭐
- Article 41 bis 1 - DPO Responsibilities ⭐
- Article 41 bis 2 - Processing Activity Register ⭐
- Article 41 bis 3 - Operations Log ⭐
- Article 45 bis 8 - Breach Notification (5 days) ⭐

---

## Search Capabilities

Users can search for:

### 1. By Article Number
- "Article 7"
- "Article 32"
- "Article 45 bis"

### 2. By Keyword
- "consent" → Returns Article 7, Article 8, etc.
- "DPO" → Returns Article 41 bis, 41 bis 1
- "breach" → Returns Article 45 bis 8, 45 bis 10
- "biometric" → Returns definitions and usage rules
- "transfer" → Returns cross-border transfer rules

### 3. By Structure
- "Title I"
- "Chapter 1"
- "Section I"

### 4. By Topic
- "penalties"
- "rights"
- "sensitive data"
- "children"
- "law enforcement"

---

## Explanations System

### What Gets Explained

Every law component has explanations:

**Law Level:**
- Overall purpose
- Who it applies to
- Key objectives
- Why it matters

**Title Level:**
- What this section covers
- Main topics
- How it fits in the law

**Chapter Level:**
- Purpose of this chapter
- Key provisions
- Related chapters

**Article Level:**
- What the rule is
- Why it exists
- Who it affects
- Real-world examples
- ✅ Permitted actions
- ❌ Prohibited actions
- Penalties for violation

### Sample Article Explanation Format

```
Article 7 - The Consent Requirement ⭐

THE RULE:
You need express consent before processing personal data.

EXCEPTIONS (When Consent NOT Required):
1. Legal obligation
2. Saving a life
3. Contract performance
4. Public interest
5. Legitimate interest

WHAT "EXPRESS CONSENT" MEANS:
- Clear affirmative action
- Not pre-checked boxes
- Specific to the processing
- Freely given
- Can be withdrawn

REAL WORLD EXAMPLES:

✅ Valid Consent:
- Clicking "I agree to marketing emails"
- Signing medical consent form

❌ Invalid Consent:
- Pre-checked boxes
- Bundled with unrelated agreements

FOR BUSINESSES:
Document when, how, and what consent was given.
```

---

## Benefits of This Setup

### 1. **Hierarchical Navigation**
Users can navigate from law → title → chapter → article or jump directly to any article.

### 2. **Rich Search**
Search across all levels - find laws by topic, article number, or keyword.

### 3. **Educational Focus**
Every component explained in plain language alongside legal text.

### 4. **Relational Structure**
Easy to:
- Find all articles in a chapter
- Find all chapters in a title
- Trace article back to parent law

### 5. **Scalable**
Easy to add:
- More laws
- More articles
- More explanations
- Translations (future)

### 6. **Performance**
- KV store provides fast lookups
- Prefix search for hierarchies
- Client-side caching possible

---

## How to Add New Content

### Adding a New Law

1. Create law data in `/supabase/functions/server/database-setup.ts`:

```typescript
export const newLaw: LawData = {
  id: 'law-xx-xx',
  number: 'Law XX-XX',
  title: 'New Law Title',
  category: 'Category',
  description: 'Brief description',
  enacted: 'Date',
  summary: ['Point 1', 'Point 2'],
  explanation: 'Detailed explanation...'
};
```

2. Add to `seedLawsData` function:

```typescript
await kvStore.set('law:law-xx-xx', newLaw);
```

3. Re-run `/init-database` endpoint

### Adding Article Explanations

1. Add to `sampleArticleExplanations` object:

```typescript
'article-X': `Article X explanation with:
- What it does
- Why it matters
- Examples
- Penalties`
```

2. Re-seed database

---

## File Structure

```
/supabase/functions/server/
├── index.tsx              # Main server with API endpoints
├── database-setup.ts      # Data models and seed data
└── kv_store.tsx          # KV store utilities (protected)

/utils/
└── api.ts                # Frontend API client

/components/
├── DatabaseInitializer.tsx          # Loading screen + seeding
├── StructuredSearchSuggestions.tsx  # Search results display
└── StructuredLawDetails.tsx         # Law details modal

/data/
└── laws-structured.ts    # Structured law data (local)

/
├── LAWS_EXPLAINED.md     # Complete law explanations (this doc)
└── DATABASE_SETUP.md     # This database guide
```

---

## Security Considerations

### What's Protected

✅ **Service Role Key** - Only server-side, never exposed
✅ **KV Store** - Only accessible through server endpoints
✅ **Write Operations** - Controlled through API endpoints

### What's Public

⚠️ **Public Anon Key** - Used for frontend API calls (read-only operations)
⚠️ **Law Content** - All law text and explanations are public (educational purpose)

### Best Practices

1. Never expose `SUPABASE_SERVICE_ROLE_KEY` to frontend
2. Use `publicAnonKey` for frontend API calls
3. Validate all inputs on server side
4. Rate limit search endpoints if needed

---

## Educational Use

This database is designed for:

✅ **Students** - Learn data protection law with explanations
✅ **Researchers** - Navigate complex legal structures
✅ **Legal Professionals** - Quick reference with full text
✅ **General Public** - Understand their privacy rights

---

## Future Enhancements

### Possible Additions

1. **User Bookmarks** - Save favorite articles
2. **Annotations** - Let users add notes
3. **Version History** - Track law amendments
4. **French/Arabic Translations** - Multi-language support
5. **Related Articles** - Link similar provisions
6. **Case Law** - Add court decisions
7. **Practical Guides** - How-to guides for compliance
8. **Comparison Tools** - Compare with other countries' laws

---

## Troubleshooting

### Database Not Initializing

**Problem:** DatabaseInitializer shows error

**Solutions:**
1. Check Supabase connection in browser console
2. Verify `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set
3. Check server logs for errors
4. Try calling `/health` endpoint first

### Search Not Working

**Problem:** Search returns no results

**Solutions:**
1. Verify database was initialized (call `/init-database`)
2. Check search query format
3. Look at browser console for errors
4. Verify KV store has data

### Cannot View Article Details

**Problem:** Modal doesn't open or shows empty

**Solutions:**
1. Check if article exists in database
2. Verify structured data format
3. Look for console errors
4. Ensure search result format is correct

---

## Performance Tips

### Caching

Consider implementing:
- Client-side caching of law data
- Local storage for recent searches
- Service worker for offline access

### Optimization

- Lazy load article details
- Paginate search results if many matches
- Index keywords for faster search
- Pre-load frequently accessed articles

---

## Support

For issues or questions about this database setup:

1. Check this documentation first
2. Review `/LAWS_EXPLAINED.md` for law content
3. Check server logs in Supabase dashboard
4. Verify API endpoints with tools like Postman

---

**Version:** 1.0
**Last Updated:** 2025
**Platform:** Supabase + Hono + React
**Data Source:** Official Journal of the Algerian Republic
