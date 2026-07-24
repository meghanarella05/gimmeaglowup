# gimmeaglowup
Gives you a glow up, literally. An AI system which analyses your body shape, skin colour and preferences.

**Final Flow:**
1. User completes the quiz → you get their profile (style, colors, budget, body type, goals, etc.)
2. LLM generates **smart search queries** based on their profile (this is where it shines).
3. Backend scraper / API collects 30–60 product links from Amazon + Myntra + others.
4. LLM acts as **Judge**: Goes through the results and filters only the ones that actually match the user’s profile well.
5. Display clean recommendations with:
   - Product title + image (if scraped)
   - Direct link
   - Why it matches (“Matches your beige neutral palette + oversized fit preference”)

This gives you **good quality links** without fighting Amazon’s bot protection too hard.

### Recommended Implementation (v1)

**Option A (Easiest & Fastest – Recommended)**
- Use Google Shopping search or normal Google search with good queries.
- Scrape the top results (easier than Amazon directly).
- LLM filters them.

**Option B (Stronger)**
- Scrape Amazon + Myntra search result pages (sort by relevance or “new arrivals”).
- Limit to 20–30 results per category to stay safe.
- Feed to LLM with clear criteria.

**LLM Judge Prompt Idea** (you’ll love this part):
You give the LLM the user profile + list of products, and it returns only the best matches with reasoning.

This plays perfectly to your strength: the **backend algo** does the heavy lifting, LLM does judgment/filtering.

---

Complete with
1. The system prompt for the LLM Judge.
2. Basic scraper code structure (Puppeteer or simpler).
3. How to structure the user profile data.

Just tell me what you want first and we’ll build this step-by-step. This project is going to look clean. 🔥

You still want to go with this as your next ship?
