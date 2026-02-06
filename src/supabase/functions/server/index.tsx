import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "npm:@supabase/supabase-js@2";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Health check endpoint
app.get("/make-server-07d2a674/health", (c) => {
  return c.json({ status: "ok" });
});

// Get all laws
app.get("/make-server-07d2a674/laws", async (c) => {
  try {
    const laws = await kv.getByPrefix('law:');
    return c.json({ success: true, laws });
  } catch (error: any) {
    console.error('Error fetching laws:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Get specific law by ID
app.get("/make-server-07d2a674/laws/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const law = await kv.get(`law:${id}`);
    
    if (!law) {
      return c.json({ success: false, error: 'Law not found' }, 404);
    }
    
    return c.json({ success: true, law });
  } catch (error: any) {
    console.error('Error fetching law:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Get titles for a law
app.get("/make-server-07d2a674/laws/:lawId/titles", async (c) => {
  try {
    const lawId = c.req.param('lawId');
    const titles = await kv.getByPrefix(`title:${lawId}:`);
    return c.json({ success: true, titles });
  } catch (error: any) {
    console.error('Error fetching titles:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Get specific title
app.get("/make-server-07d2a674/titles/:titleId", async (c) => {
  try {
    const titleId = c.req.param('titleId');
    const title = await kv.get(`title:${titleId}`);
    
    if (!title) {
      return c.json({ success: false, error: 'Title not found' }, 404);
    }
    
    return c.json({ success: true, title });
  } catch (error: any) {
    console.error('Error fetching title:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Get chapters for a title
app.get("/make-server-07d2a674/titles/:titleId/chapters", async (c) => {
  try {
    const titleId = c.req.param('titleId');
    const chapters = await kv.getByPrefix(`chapter:${titleId}:`);
    return c.json({ success: true, chapters });
  } catch (error: any) {
    console.error('Error fetching chapters:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Get specific chapter
app.get("/make-server-07d2a674/chapters/:chapterId", async (c) => {
  try {
    const chapterId = c.req.param('chapterId');
    const chapter = await kv.get(`chapter:${chapterId}`);
    
    if (!chapter) {
      return c.json({ success: false, error: 'Chapter not found' }, 404);
    }
    
    return c.json({ success: true, chapter });
  } catch (error: any) {
    console.error('Error fetching chapter:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Get articles for a chapter
app.get("/make-server-07d2a674/chapters/:chapterId/articles", async (c) => {
  try {
    const chapterId = c.req.param('chapterId');
    const articles = await kv.getByPrefix(`article:${chapterId}:`);
    return c.json({ success: true, articles });
  } catch (error: any) {
    console.error('Error fetching articles:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Get specific article
app.get("/make-server-07d2a674/articles/:articleId", async (c) => {
  try {
    const articleId = c.req.param('articleId');
    const article = await kv.get(`article:${articleId}`);
    
    if (!article) {
      return c.json({ success: false, error: 'Article not found' }, 404);
    }
    
    return c.json({ success: true, article });
  } catch (error: any) {
    console.error('Error fetching article:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Get enriched article data (GDPR mapping, control types, cybercrime risks)
app.get("/make-server-07d2a674/articles/:articleId/enriched", async (c) => {
  try {
    const articleId = c.req.param('articleId');
    // Extract law number from article ID (e.g., "article-7" -> "law-18-07")
    const lawId = articleId.includes('bis') ? 'law-25-11' : 'law-18-07';
    
    const enriched = await kv.get(`enriched-article:${lawId}:${articleId}`);
    
    if (!enriched) {
      return c.json({ success: false, error: 'Enriched data not found' }, 404);
    }
    
    return c.json({ success: true, enriched });
  } catch (error: any) {
    console.error('Error fetching enriched article:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Get explanation for any item
app.get("/make-server-07d2a674/explanations/:itemId", async (c) => {
  try {
    const itemId = c.req.param('itemId');
    const explanation = await kv.get(`explanation:${itemId}`);
    
    if (!explanation) {
      return c.json({ success: false, error: 'Explanation not found' }, 404);
    }
    
    return c.json({ success: true, explanation });
  } catch (error: any) {
    console.error('Error fetching explanation:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Search across all laws, titles, chapters, articles
app.post("/make-server-07d2a674/search", async (c) => {
  try {
    const { query } = await c.req.json();
    
    if (!query || query.trim().length === 0) {
      return c.json({ success: true, results: [] });
    }
    
    const searchTerm = query.toLowerCase().trim();
    const results: any[] = [];
    
    // Search laws
    const laws = await kv.getByPrefix('law:');
    laws.forEach((law: any) => {
      if (
        law.title?.toLowerCase().includes(searchTerm) ||
        law.number?.toLowerCase().includes(searchTerm) ||
        law.description?.toLowerCase().includes(searchTerm) ||
        law.summary?.some((s: string) => s.toLowerCase().includes(searchTerm))
      ) {
        results.push({
          type: 'law',
          data: law,
          matchType: 'law'
        });
      }
    });
    
    // Search articles
    const articles = await kv.getByPrefix('article:');
    articles.forEach((article: any) => {
      if (
        article.number?.toLowerCase().includes(searchTerm) ||
        article.articleTitle?.toLowerCase().includes(searchTerm) ||
        article.content?.toLowerCase().includes(searchTerm) ||
        article.explanation?.toLowerCase().includes(searchTerm) ||
        article.keywords?.some((k: string) => k.toLowerCase().includes(searchTerm))
      ) {
        results.push({
          type: 'article',
          data: article,
          matchType: 'article'
        });
      }
    });
    
    return c.json({ success: true, results });
  } catch (error: any) {
    console.error('Error searching:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Initialize/seed database
app.post("/make-server-07d2a674/init-database", async (c) => {
  try {
    // Import the seeding function
    const { seedLawsData, law1807, law2511 } = await import('./database-setup.ts');
    
    // Seed the data
    const result = await seedLawsData(supabase, kv);
    
    return c.json({ 
      success: true, 
      message: 'Database initialized and seeded successfully',
      result 
    });
  } catch (error: any) {
    console.error('Error initializing database:', error);
    return c.json({ success: false, error: error.message }, 500);
  }
});

Deno.serve(app.fetch);