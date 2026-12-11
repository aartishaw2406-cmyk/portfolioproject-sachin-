/* ------------------------------------------------------------------
   BLOG ARTICLES. One object per article. Edit text here, nothing else.
   - slug  : the web address, e.g. yoursite.com/#/blog/technical-seo-checklist
   - date  : add as 'DD Month YYYY' (e.g. '12 December 2026'). Empty = not shown.
   - Each chapter: h (heading), p (paragraphs), ul (bullets), ol (numbered steps).
   DRAFTS: review every article, add real examples and results before publishing.
------------------------------------------------------------------- */

const A = (slug, cat, kw, title, cover, intro, tldr, chapters) => ({
  slug, cat, kw, title, cover, intro, tldr, chapters, date: '',
});

export const articles = [
  A(
    'complete-search-visibility-guide',
    'Pillar guide',
    'SEO guide 2027',
    'SEO, AIO, SXO, GEO and GBP: The Complete Search Visibility Guide for 2027',
    { title: 'Complete Search Visibility Guide', sub: 'SEO guide 2027' },
    `Search is no longer one list of blue links. Visibility now means ranking in Google, appearing in AI answers, giving visitors a good experience and showing up on the map. This guide explains how SEO, AIO, GEO, SXO and Google Business Profile fit together, and where to start.`,
    [
      `SEO is the foundation: AI answers and maps still draw on pages that are crawlable, relevant and trusted.`,
      `AIO, GEO and SXO are layers on top: clear answers, strong entity signals and a smooth path to the enquiry.`,
      `Start with technical health and a few priority pages, then build local and AI visibility on that base.`,
    ],
    [
      {
        h: 'What search visibility means now',
        p: [
          `Search visibility is how often and how prominently your business appears when people look for what you offer. That includes the classic results, the map pack, featured snippets, AI-generated summaries and answers inside tools such as ChatGPT, Gemini and Perplexity.`,
          `These surfaces overlap. A page that is technically sound, clearly written and trusted is more likely to rank, more likely to be quoted in a summary, and more likely to convert the visitor who lands on it.`,
        ],
      },
      {
        h: 'SEO: the foundation',
        p: [
          `Search engine optimization (SEO) is the work of making a website easy to crawl, understand and trust, and of matching each page to what people actually search for. Everything else in this guide depends on it.`,
        ],
        ul: [
          `Technical health: pages that are crawlable, indexable, fast and secure.`,
          `Content that matches search intent, with one clear topic per page.`,
          `Authority: links and mentions from credible sources, plus real expertise shown on the page.`,
        ],
      },
      {
        h: 'AIO and GEO: being used in AI answers',
        p: [
          `AI Overview optimization (AIO) and generative engine optimization (GEO) aim to make your content easy for AI systems to find, understand and cite. There is no secret markup. Google says the same fundamentals that help a site in Search also apply to its AI features, so helpful content, a clean technical setup and accurate structured data are the base.`,
          `On top of that, write answers that can stand alone: a short, direct answer under each question, clear definitions, and named entities (your business, people, products and places) used consistently across the web.`,
        ],
      },
      {
        h: 'SXO: from click to customer',
        p: [
          `Search experience optimization (SXO) joins SEO with user experience. A page can rank and still lose the visitor if it is slow, confusing, or does not answer the question that brought them there.`,
          `Check three things on every priority page: does it match the search intent, can a visitor find the next step within seconds on a phone, and is the form, call button or booking link easy to use?`,
        ],
      },
      {
        h: 'Google Business Profile: winning the map',
        p: [
          `Google Business Profile (GBP, formerly Google My Business or GMB) controls how a local business appears on Google Maps and in local results. Google describes local ranking in terms of relevance, distance and prominence, so complete and accurate information matters as much as reviews.`,
        ],
        ul: [
          `Choose the most accurate primary category and add relevant secondary ones.`,
          `List services, hours and service areas accurately.`,
          `Add real photos and keep details consistent with your website.`,
          `Ask real customers for reviews and reply to them.`,
        ],
      },
      {
        h: 'How the layers connect',
        p: [
          `Think of one system, not five projects. Technical SEO and good content get you indexed and ranked. Entity clarity and direct answers help AI systems quote you. SXO turns visits into enquiries. GBP brings in high-intent local searches. Reviews, mentions and real expertise feed trust across all of them.`,
        ],
      },
      {
        h: 'Where to start',
        p: [`If you are not sure what to fix first, work through this order:`],
        ol: [
          `Audit technical health in Google Search Console: indexing, mobile usability and Core Web Vitals.`,
          `Pick the three pages that should earn enquiries and rewrite each around one search intent.`,
          `Add FAQs with direct answers, visible on the page.`,
          `Complete and verify your Google Business Profile if you serve a local area.`,
          `Track clicks, impressions, calls and enquiries every month and adjust.`,
        ],
      },
      {
        h: 'Set realistic expectations',
        p: [
          `Results depend on competition, the condition of the website and the consistency of the work. Treat this as a monthly cycle of fixing, publishing and measuring, not a one-off project, and be wary of anyone who guarantees a ranking.`,
        ],
      },
    ]
  ),

  A(
    'technical-seo-checklist-2027',
    'SEO',
    'technical SEO checklist',
    'Technical SEO Checklist 2027: Fix What Stops Your Website From Ranking',
    { title: 'Technical SEO Checklist 2027', sub: 'Technical SEO checklist' },
    `Great content cannot rank if search engines cannot crawl, render or index it. Use this checklist to find the technical problems that quietly hold a website back, and fix them in a sensible order.`,
    [
      `Make sure important pages can be crawled and are actually indexed.`,
      `Fix redirects, canonicals and speed on the pages that matter most.`,
      `Prioritise by impact: indexing blockers first, polish last.`,
    ],
    [
      {
        h: 'Make sure Google can crawl the site',
        p: [`Crawling comes before everything else. If a page is blocked or buried, it cannot rank.`],
        ul: [
          `Check robots.txt: it should not block important sections, CSS or JavaScript files.`,
          `Submit an XML sitemap in Google Search Console and include only indexable, canonical URLs.`,
          `Make sure every important page is linked from other pages, and avoid orphan pages with no internal links.`,
          `Keep important pages within a few clicks of the homepage.`,
        ],
      },
      {
        h: 'Check indexing in Search Console',
        p: [
          `Open the Pages report and look at why URLs are not indexed. Common reasons include noindex tags, duplicate pages without a chosen canonical, redirects and pages Google crawled but chose not to index.`,
          `Use the URL Inspection tool on your most important pages. It shows whether the page is indexed, which canonical Google chose, and how the page looks once rendered.`,
        ],
      },
      {
        h: 'Fix status codes, redirects and canonicals',
        ul: [
          `Use 301 redirects for permanent moves and avoid long redirect chains.`,
          `Fix internal links that point to 404 pages or to redirected URLs.`,
          `Choose one version of the site (https, and www or non-www) and redirect the others to it.`,
          `Add a self-referencing canonical tag on each indexable page, and make sure it points to the version you want ranked.`,
        ],
      },
      {
        h: 'Speed and Core Web Vitals',
        p: [
          `Core Web Vitals measure real-user experience. Google's guidance for a good score is a Largest Contentful Paint of 2.5 seconds or less, an Interaction to Next Paint of 200 milliseconds or less, and a Cumulative Layout Shift of 0.1 or less, measured for most visitors.`,
          `Check your own pages in PageSpeed Insights and the Core Web Vitals report in Search Console. The usual fixes are simple:`,
        ],
        ul: [
          `Compress images and serve modern formats such as WebP or AVIF.`,
          `Lazy-load images below the fold, but not the main image at the top.`,
          `Remove or delay third-party scripts you do not need.`,
          `Set width and height on images and embeds so the layout does not jump.`,
        ],
      },
      {
        h: 'Mobile and rendering',
        p: [
          `Google primarily uses the mobile version of a page for indexing, so the content visitors need must be present on mobile, not hidden or removed. If the site relies on JavaScript, use URL Inspection to confirm the rendered page still contains the main text, links and structured data.`,
        ],
      },
      {
        h: 'Metadata, headings and structured data',
        ul: [
          `Give every page a unique title and meta description that match its search intent.`,
          `Use one clear H1 and a logical heading structure.`,
          `Add structured data that matches what is visible on the page, such as Organization, LocalBusiness, Product, Article or BreadcrumbList.`,
          `Validate markup with Google's Rich Results Test.`,
        ],
      },
      {
        h: 'Security, duplicates and international setup',
        ul: [
          `Serve every page over HTTPS and fix mixed-content warnings.`,
          `Control duplicate URLs created by filters, parameters and tracking tags with canonicals or sensible internal linking.`,
          `If you publish in several languages or countries, add correct hreflang annotations.`,
        ],
      },
      {
        h: 'How to prioritise',
        ol: [
          `Fix anything that stops key pages being crawled or indexed.`,
          `Clean up redirects, canonicals and broken internal links.`,
          `Improve Core Web Vitals on the pages that earn enquiries.`,
          `Add or correct structured data and metadata.`,
          `Re-check Search Console monthly to catch new issues early.`,
        ],
      },
    ]
  ),

  A(
    'keyword-research-topic-clusters',
    'SEO',
    'topical authority',
    'Keyword Research and Topic Clusters: How to Build Topical Authority',
    { title: 'Topic Clusters & Topical Authority', sub: 'Keyword research' },
    `Ranking for one keyword is fragile. Covering a whole topic well, with pages that support each other, is what builds lasting visibility. Here is a practical way to research keywords and turn them into topic clusters.`,
    [
      `Start from real customer questions, not just tool volumes.`,
      `Give each search intent its own page, and link related pages together.`,
      `Measure the whole cluster, not a single keyword.`,
    ],
    [
      {
        h: 'Start with the customer question',
        p: [`The best keyword ideas come from how real people describe their problem. Collect them from several places before opening any tool:`],
        ul: [
          `Google Search Console: queries your site already appears for.`,
          `Sales calls, emails and WhatsApp chats: the exact words customers use.`,
          `Google autocomplete and the People Also Ask boxes.`,
          `Competitor pages and their headings.`,
          `Reviews and forums in your industry.`,
        ],
      },
      {
        h: 'Group keywords by intent',
        p: [
          `Search intent is what the person wants to do. Sort every keyword into one of four groups: informational (learning), commercial (comparing), transactional (ready to buy or enquire) and navigational (looking for a specific brand).`,
          `Give each intent its own page. If two pages target the same intent they compete with each other, which is called keyword cannibalization.`,
        ],
      },
      {
        h: 'Build a pillar and cluster structure',
        p: [
          `A pillar page covers a broad topic in depth. Cluster pages go deep on specific subtopics and link back to the pillar, while the pillar links out to each of them.`,
          `For example, a dental clinic could build a pillar on teeth whitening, with cluster pages on the available methods, how long results last, typical costs, aftercare and common mistakes. Each page answers one question, and together they cover the topic.`,
        ],
      },
      {
        h: 'Check the competition honestly',
        p: [
          `Before choosing a keyword, search it and look at who ranks. Are they large brands, directories or small specialists? What format do the top pages use? Ask whether you can add something they do not, such as real examples, local knowledge or better explanations.`,
          `A newer website usually does better by starting with narrower, long-tail searches such as the product plus the city, then moving to broader terms as authority grows.`,
        ],
      },
      {
        h: 'Link the cluster together',
        ul: [
          `Link from each cluster page to the pillar using descriptive anchor text.`,
          `Link between cluster pages where they genuinely help the reader.`,
          `Add the pillar and key pages to the main navigation or a clear hub page.`,
        ],
      },
      {
        h: 'Measure topical authority',
        p: [
          `"Topical authority" is industry shorthand, not a metric Google reports. You can still track the signs of it: growing impressions across the group of queries in Search Console, improving average position for the cluster, more internal link clicks, and more enquiries from those pages.`,
        ],
      },
      {
        h: 'A simple process',
        ol: [
          `Collect questions and queries from customers and Search Console.`,
          `Group them by topic and by intent.`,
          `Choose one pillar topic and 6 to 10 supporting subtopics.`,
          `Write or improve one page per intent and link them together.`,
          `Review the cluster's performance every month and fill the gaps.`,
        ],
      },
    ]
  ),

  A(
    'appear-in-google-ai-overviews',
    'AIO',
    'AI Overviews optimization',
    'How to Appear in Google AI Overviews: A Practical AIO Guide',
    { title: 'Appear in Google AI Overviews', sub: 'AI Overviews optimization' },
    `Google AI Overviews summarise an answer at the top of some search results and link to the sources behind it. You cannot pay or apply to be included, but you can make your pages easier to use as a source. Here is what actually helps.`,
    [
      `There is no special markup: standard SEO fundamentals are the entry ticket.`,
      `Lead with a clear, direct answer, then add depth that others cannot copy.`,
      `Track overall Search performance and check Google's current documentation, as features change.`,
    ],
    [
      {
        h: 'What AI Overviews are',
        p: [
          `An AI Overview is a generated summary shown for some searches, with links to pages that support it. It tends to appear for questions that need a synthesised answer rather than a single fact. Where and how it appears changes over time, so avoid strategies that depend on one exact format.`,
        ],
      },
      {
        h: 'Start with eligibility',
        p: [
          `Google states that to appear as a supporting link in its AI features, a page must be indexed and eligible to be shown with a snippet in Google Search. There are no additional technical requirements. That means the basics matter first:`,
        ],
        ul: [
          `The page is crawlable and indexed.`,
          `You are not blocking snippets with a nosnippet or similar directive.`,
          `The page loads quickly and works well on mobile.`,
        ],
      },
      {
        h: 'Write for the answer',
        ul: [
          `Use question-style headings that match how people search.`,
          `Put a short, direct answer straight under the heading, then explain.`,
          `Use lists for steps, tables for comparisons and clear definitions for terms.`,
          `Keep each section focused on one question so it can stand alone.`,
        ],
      },
      {
        h: 'Add what AI cannot copy',
        p: [
          `Generic summaries are easy to produce. Pages that include first-hand experience, original data, screenshots, real examples and expert quotes give an AI system and a reader something worth citing. Show who wrote the page and why they are qualified.`,
        ],
      },
      {
        h: 'Support the page with structured data and entities',
        p: [
          `Structured data helps search engines understand a page, but it does not guarantee inclusion. Make sure any markup matches the visible content. Keep your business name, address, phone number and descriptions consistent across your website, Google Business Profile and other profiles so your brand is recognised as one entity.`,
        ],
      },
      {
        h: 'Measure and adapt',
        p: [
          `Google has said that traffic from its AI features is included in the overall Search totals in Search Console, so there may be no separate AI Overview report. Watch impressions and clicks for the question-style queries you target, and check Google's documentation periodically, because the details change.`,
        ],
      },
      {
        h: 'Common mistakes',
        ul: [
          `Publishing thin pages that repeat what everyone else says.`,
          `Stuffing keywords instead of answering the question.`,
          `Hiding the main answer behind tabs, scripts or pop-ups.`,
          `Chasing guarantees. Nobody can promise inclusion in an AI Overview.`,
        ],
      },
    ]
  ),

  A(
    'geo-explained-get-cited-by-ai',
    'GEO',
    'generative engine optimization',
    'GEO Explained: How to Get Cited by ChatGPT, Gemini and Perplexity',
    { title: 'GEO Explained', sub: 'Generative engine optimization' },
    `More people ask AI tools for recommendations instead of scrolling through results. Generative engine optimization (GEO) is the work of making your brand easy for those tools to find, understand and cite. This guide explains how it works in practice.`,
    [
      `GEO is about being quoted in AI answers, not only listed in results.`,
      `Clear entities, citable content and third-party mentions are the main levers.`,
      `Nothing is guaranteed, so measure by asking the tools your customers' questions.`,
    ],
    [
      {
        h: 'What GEO means',
        p: [
          `GEO means shaping your online presence so generative AI tools such as ChatGPT, Gemini, Perplexity and Copilot can retrieve your content and mention your brand when they answer a question. Ranking asks "can you be found?". GEO also asks "can you be quoted and trusted?".`,
        ],
      },
      {
        h: 'How these tools find sources',
        p: [
          `Many AI tools answer from a mix of trained knowledge and live web retrieval. For the live part, they need to reach your pages, so being crawlable and indexed still matters. Most AI companies publish the names of their crawlers, and robots.txt controls which ones can access your site. Review your rules on purpose rather than by accident, and check each provider's documentation for current details.`,
        ],
      },
      {
        h: 'Make your brand a clear entity',
        ul: [
          `Describe who you are and what you do in plain words on the homepage and About page.`,
          `Use the same business name, description and contact details everywhere.`,
          `Create author pages that show experience and credentials.`,
          `Add Organization or Person structured data that matches the page.`,
          `Keep your LinkedIn, Google Business Profile and relevant directory profiles complete and consistent.`,
        ],
      },
      {
        h: 'Create content that is easy to cite',
        ul: [
          `Answer a question in the first sentences, then explain.`,
          `Define terms clearly so a definition can be lifted on its own.`,
          `Publish original data, surveys or case notes that cannot be found elsewhere.`,
          `Use comparison tables and step-by-step lists.`,
          `Show a clear updated date and keep important pages current.`,
        ],
      },
      {
        h: 'Earn mentions from other sources',
        p: [
          `AI systems lean on information that several independent sources agree on. Credible mentions in industry sites, news, podcasts, review platforms and directories make your claims easier to trust. This is the same work as digital PR and reputation building, aimed at being quoted as well as linked.`,
        ],
      },
      {
        h: 'What about llms.txt?',
        p: [
          `llms.txt is a proposed file that lists your key pages for AI systems. It is not an established standard, and the major AI providers have not confirmed that they use it for citations. Adding one is low effort and harmless, but do not rely on it.`,
        ],
      },
      {
        h: 'How to track it',
        p: [`Results vary between tools and between days, so look for trends, not single answers. A simple routine:`],
        ol: [
          `Write 10 to 20 questions your customers really ask.`,
          `Ask them in each AI tool every month and record whether your brand is mentioned or cited.`,
          `Check GA4 referral traffic from AI tools to see which pages get visits.`,
          `Improve the pages and facts behind the questions where you are missing.`,
        ],
      },
    ]
  ),

  A(
    'seo-vs-aio-vs-geo-vs-sxo',
    'Comparison',
    'SEO vs GEO',
    `SEO vs AIO vs GEO vs SXO: What's the Difference and Which Do You Need?`,
    { title: 'SEO vs AIO vs GEO vs SXO', sub: 'What is the difference?' },
    `The acronyms multiply, but the ideas are simpler than they look. Here is what each one means, how they overlap, and how to decide where to spend your time first.`,
    [
      `SEO gets you ranked, AIO and GEO get you quoted by AI, SXO gets you customers.`,
      `They overlap heavily, so treat them as layers of one plan.`,
      `Choose the first step based on your biggest gap today.`,
    ],
    [
      {
        h: 'The quick answer',
        ul: [
          `SEO (search engine optimization): ranking in search results.`,
          `AIO (AI Overview optimization): appearing as a source in Google's AI summaries.`,
          `GEO (generative engine optimization): being cited by AI tools such as ChatGPT, Gemini and Perplexity.`,
          `SXO (search experience optimization): turning search visitors into leads or sales by improving the experience.`,
          `GBP (Google Business Profile): showing up in local results and on Google Maps.`,
        ],
      },
      {
        h: 'How they overlap',
        p: [
          `All of them reward the same basics: a site that is easy to crawl, pages that answer real questions clearly, and a brand that people and machines can trust. The differences are in the goal. SEO targets position, AIO and GEO target citation, and SXO targets what happens after the click.`,
        ],
      },
      {
        h: 'Which one do you need first?',
        ul: [
          `New or technically messy website: start with SEO fundamentals.`,
          `Local business that serves a city or area: start with GBP and local SEO.`,
          `Good content but little visibility in AI answers: work on AIO and GEO.`,
          `Plenty of traffic but few enquiries: start with SXO.`,
        ],
      },
      {
        h: 'Common mistakes',
        ul: [
          `Treating each acronym as a separate project with a separate budget.`,
          `Skipping SEO basics because AI search sounds more exciting.`,
          `Chasing rankings without checking whether visitors convert.`,
        ],
      },
      {
        h: 'A simple plan',
        ol: [
          `Fix technical health and make key pages indexable.`,
          `Rewrite priority pages around one clear intent each, with direct answers.`,
          `Improve the page experience and make the next step obvious.`,
          `Strengthen your brand's entity and profiles, including Google Business Profile.`,
          `Measure rankings, AI mentions, enquiries and revenue together.`,
        ],
      },
    ]
  ),

  A(
    'sxo-guide-search-experience-optimization',
    'SXO',
    'search experience optimization',
    'SXO Guide: Turn Search Traffic Into Leads With a Better User Experience',
    { title: 'SXO Guide', sub: 'Search experience optimization' },
    `Traffic only matters if it turns into enquiries or sales. Search experience optimization (SXO) combines SEO with user experience so the people who find you also take the next step.`,
    [
      `Match the page to the intent that brought the visitor there.`,
      `Make it fast, readable and trustworthy on a phone.`,
      `Make the next step obvious, then measure it.`,
    ],
    [
      {
        h: 'What SXO is',
        p: [
          `SEO asks how to get the click. SXO asks what happens next. It treats a search visit as the start of a journey and improves the page so the visitor finds the answer, trusts you and acts.`,
        ],
      },
      {
        h: 'Match the intent',
        p: [
          `Search the keyword yourself and look at what ranks. If the results are guides, a sales page will struggle, and if they are product pages, a long article will too. Build the page type people expect, then add what makes yours better.`,
        ],
      },
      {
        h: 'Make the page easy to use',
        ul: [
          `Fast loading, especially on mobile networks.`,
          `Readable text, with short paragraphs and clear headings.`,
          `Simple navigation and no pop-ups blocking the content.`,
          `Buttons and links large enough to tap comfortably.`,
        ],
      },
      {
        h: 'Build trust on the page',
        ul: [
          `Show real reviews, client names where permitted, and credentials.`,
          `Explain your process and what happens after someone contacts you.`,
          `Give clear contact details, an address and the business name.`,
          `Be upfront about pricing or at least how pricing works.`,
        ],
      },
      {
        h: 'Make the next step obvious',
        p: [
          `Every priority page needs one main action: call, book, request a quote or send a message. Keep forms short, add click-to-call and WhatsApp buttons for mobile visitors, and repeat the call to action after the key sections.`,
        ],
      },
      {
        h: 'Measure what matters',
        ul: [
          `Set up GA4 events for form submissions, phone clicks and booking clicks.`,
          `Watch click-through rate and position for the page's queries in Search Console.`,
          `Use a free session-recording or heatmap tool to see where visitors get stuck.`,
          `Change one thing at a time so you know what worked.`,
        ],
      },
      {
        h: 'A quick SXO audit',
        ol: [
          `Pick one page that already gets traffic.`,
          `Compare it with the top results for its main keyword.`,
          `Fix speed and mobile problems first.`,
          `Improve the headline, answer and call to action.`,
          `Track enquiries from that page for 30 days.`,
        ],
      },
    ]
  ),

  A(
    'google-business-profile-optimization',
    'Local SEO',
    'Google Business Profile optimization',
    'Google Business Profile (GMB) Optimization: How to Compete in the Local Map Pack',
    { title: 'Google Business Profile Optimization', sub: 'Compete in the local map pack' },
    `For many local businesses, the map pack is the most valuable place on Google. Google My Business is now called Google Business Profile (GBP), and getting it right is one of the fastest ways to be found by nearby customers.`,
    [
      `Fill in every relevant section accurately, and keep it consistent with your website.`,
      `Follow Google's guidelines on names and reviews. Shortcuts get profiles suspended.`,
      `Track calls, direction requests and website clicks, and keep updating.`,
    ],
    [
      {
        h: 'GBP, GMB and what changed',
        p: [
          `Google My Business was renamed Google Business Profile, and profiles are now managed directly from Google Search and Maps. The goals are the same: control how your business appears, and help nearby customers call, visit or browse your website. First, claim and verify your profile.`,
        ],
      },
      {
        h: 'How the map pack ranks businesses',
        p: [
          `Google says local results are based mainly on relevance, distance and prominence. Relevance is how well your profile matches the search, distance is how far you are from the searcher, and prominence is how well known you are, including reviews and links. You cannot change distance, so focus on relevance and prominence.`,
        ],
      },
      {
        h: 'Complete the core profile',
        ul: [
          `Business name: use your real-world name exactly. Adding keywords breaks Google's guidelines.`,
          `Categories: pick the most accurate primary category and add relevant secondary categories.`,
          `Address or service area, phone number, website and opening hours.`,
          `Services or products with clear descriptions.`,
          `A concise business description that explains what you do and where.`,
          `Attributes, such as wheelchair access or online appointments, where they apply.`,
        ],
      },
      {
        h: 'Photos and posts',
        p: [
          `Upload real photos of your premises, team, products and work. Keep adding new ones. Use posts to share offers, updates and events so the profile shows recent activity.`,
        ],
      },
      {
        h: 'Reviews',
        ul: [
          `Ask every happy customer, ideally right after the service, with a direct review link.`,
          `Never offer discounts or gifts for reviews, and do not only ask people you expect to be positive.`,
          `Reply to every review politely, including the negative ones.`,
          `Report fake or policy-breaking reviews through the proper tools.`,
        ],
      },
      {
        h: 'Support the profile from your website',
        ul: [
          `Create a clear location or service page for each place you serve.`,
          `Keep your name, address and phone number identical to your profile.`,
          `Embed a map, and add LocalBusiness structured data.`,
          `Link the profile's website button to the most relevant page.`,
        ],
      },
      {
        h: 'Track and improve',
        ol: [
          `Review the profile's performance data: calls, direction requests and website clicks.`,
          `Check Search Console for local queries leading to your website.`,
          `Update hours, photos and services whenever something changes.`,
          `Repeat monthly and compare against nearby competitors.`,
        ],
      },
    ]
  ),

  A(
    'local-seo-playbook',
    'Local SEO',
    'local SEO strategy',
    'Local SEO Playbook: Reviews, Citations and Location Pages That Bring Customers',
    { title: 'Local SEO Playbook', sub: 'Local SEO strategy' },
    `Local SEO helps nearby customers find you when they are ready to act. This playbook covers the parts that matter most: location pages, reviews, citations, local content and structured data.`,
    [
      `Local searches carry strong intent, so accuracy and trust win.`,
      `Build useful location pages, collect genuine reviews and keep listings consistent.`,
      `Never copy the same page for every city. Add real local detail.`,
    ],
    [
      {
        h: 'How local search works',
        p: [
          `When someone searches for something "near me" or includes a place name, Google combines the topic with the person's location. The result is the map pack followed by regular listings. Your Google Business Profile and your website both feed into it, so they need to agree.`,
        ],
      },
      {
        h: 'Location pages that earn their place',
        p: [
          `A good location or service-area page is written for the people in that place. A page that is copied for every city with only the name changed is thin content and can be treated as a doorway page. Instead, include:`,
        ],
        ul: [
          `The services you offer there and how you deliver them.`,
          `Address, phone number, hours and an embedded map where relevant.`,
          `Local proof: real projects, customers, photos or testimonials.`,
          `Answers to questions people in that area ask.`,
        ],
      },
      {
        h: 'Reviews',
        p: [
          `Reviews influence both visibility and whether people choose you. Ask consistently, reply to every review and mention the service and place naturally when customers write them. Do not buy reviews or offer rewards, since this goes against Google's policies.`,
        ],
      },
      {
        h: 'Citations',
        p: [
          `Citations are mentions of your business name, address and phone number on other sites. Aim for accurate, consistent listings on relevant directories, industry sites and maps, and fix or remove duplicates. A few good listings are better than hundreds of poor ones.`,
        ],
      },
      {
        h: 'Local content and links',
        ul: [
          `Sponsor or support local events and ask for a link.`,
          `Write about local topics your customers care about.`,
          `Partner with nearby businesses, suppliers and associations.`,
          `Share case studies from nearby customers where you have permission.`,
        ],
      },
      {
        h: 'Local structured data',
        p: [
          `Add LocalBusiness structured data, with name, address, phone, opening hours and the right business type, to the relevant pages. It must match what is visible on the page and what is in your profile.`,
        ],
      },
      {
        h: 'The playbook in order',
        ol: [
          `Verify and fully complete your Google Business Profile.`,
          `Make name, address and phone identical across your website and listings.`,
          `Build one useful page for each main service and area.`,
          `Collect and answer reviews every week.`,
          `Clean up citations and earn a few local links.`,
          `Track calls, direction requests and local enquiries monthly.`,
        ],
      },
      {
        h: 'Works for many kinds of business',
        p: [
          `The same steps apply whether you run a restaurant, a clinic, a shop or a service business. What changes is the detail: the services, the questions customers ask and the local proof you can show.`,
        ],
      },
    ]
  ),

  A(
    'eeat-in-the-ai-search-era',
    'Trust',
    'E-E-A-T SEO',
    'E-E-A-T in the AI Search Era: How to Prove Your Content Can Be Trusted',
    { title: 'E-E-A-T in the AI Search Era', sub: 'E-E-A-T SEO' },
    `Search engines and AI tools both need to decide who to trust. E-E-A-T, which stands for Experience, Expertise, Authoritativeness and Trust, is the framework Google's quality guidelines use to describe that. Here is how to show it on your website.`,
    [
      `E-E-A-T is a quality framework, not a single ranking switch. Trust is the centre of it.`,
      `Show who is behind the content, what they have done and how you know.`,
      `Back claims with sources and keep important pages current.`,
    ],
    [
      {
        h: 'What E-E-A-T is',
        p: [
          `E-E-A-T comes from Google's Search Quality Rater Guidelines, which human raters use to judge the quality of results. It is not a single score or a direct ranking factor, but Google's ranking systems aim to reward content that shows these qualities. Google describes trust as the most important of the four.`,
        ],
        ul: [
          `Experience: first-hand, real-world use or involvement.`,
          `Expertise: knowledge and skill in the topic.`,
          `Authoritativeness: being a recognised source in your field.`,
          `Trust: being accurate, honest, safe and transparent.`,
        ],
      },
      {
        h: 'Show real experience',
        p: [
          `Content that comes from doing the work stands out. Include original photos and screenshots, real examples, results you can verify, and lessons from mistakes. A reader and a machine can both tell the difference between a summary of other pages and a page written by someone who has done it.`,
        ],
      },
      {
        h: 'Show who is behind the content',
        ul: [
          `Add an author name, photo and short bio to articles.`,
          `Link to an author page with qualifications, experience and profiles.`,
          `Keep an About page that explains who runs the business.`,
          `Make contact details, address and policies easy to find.`,
        ],
      },
      {
        h: 'Back claims with sources',
        p: [
          `Link to primary sources such as official documentation, studies and standards when you state facts. Show the date a page was published or updated, and review important pages regularly so the information stays correct.`,
        ],
      },
      {
        h: 'Build authority beyond your website',
        ul: [
          `Earn mentions and links from respected sites in your field.`,
          `Collect genuine reviews on Google and relevant platforms.`,
          `Contribute interviews, talks or guest articles where you can.`,
          `Keep profiles such as LinkedIn and your Google Business Profile accurate.`,
        ],
      },
      {
        h: 'Take extra care with sensitive topics',
        p: [
          `Google applies higher standards to topics that can affect health, finances or safety, often called "Your Money or Your Life" topics. If you write about these, use qualified authors, cite reliable sources and be clear about the limits of your advice.`,
        ],
      },
      {
        h: 'A quick E-E-A-T checklist',
        ol: [
          `Every article has a named, real author with a short bio.`,
          `Pages include first-hand examples, not only summaries.`,
          `Claims link to reliable sources, and dates are shown.`,
          `The About, Contact and policy pages are complete.`,
          `The brand is mentioned accurately by other trusted sites.`,
        ],
      },
    ]
  ),
];

export const wordCount = (a) =>
  [a.intro, ...a.tldr, ...a.chapters.flatMap((c) => [c.h, ...(c.p || []), ...(c.ul || []), ...(c.ol || [])])]
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;