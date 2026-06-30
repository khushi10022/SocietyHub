const AUTHORITY_MAP = {
  'Road damage': 'Roads & Infrastructure Department',
  'Water leakage': 'Municipal Water Board',
  'Street lighting': 'Electricity Board',
  'Garbage': 'Sanitation Department',
  'Drainage': 'Drainage Department',
  'Encroachment': 'Town Planning Authority',
  'Noise pollution': 'Pollution Control Board',
  'Security': 'Society Security',
  'Maintenance': 'Maintenance Office',
  'Other': 'Society Office',
};

const DEMO_RESULTS = [
  { category: 'Road damage', severity: 'High', title: 'Large pothole on road surface', description: 'Significant road damage with deep pothole. Poses risk to vehicles and pedestrians.', confidence: 91, department: 'Roads & Infrastructure Department', urgencyScore: 7 },
  { category: 'Water leakage', severity: 'Critical', title: 'Burst water pipeline flooding road', description: 'Major pipeline rupture causing extensive flooding.', confidence: 88, department: 'Municipal Water Board', urgencyScore: 9 },
  { category: 'Street lighting', severity: 'Medium', title: 'Non-functional street lights', description: 'Multiple street lights not working, creating safety hazard at night.', confidence: 95, department: 'Electricity Board', urgencyScore: 5 },
  { category: 'Garbage', severity: 'High', title: 'Overflowing garbage dump site', description: 'Uncollected waste creating health hazard.', confidence: 93, department: 'Sanitation Department', urgencyScore: 6 },
  { category: 'Maintenance', severity: 'Medium', title: 'Lift not functioning properly', description: 'Elevator making unusual noises and stopping intermittently.', confidence: 89, department: 'Maintenance Office', urgencyScore: 6 },
];

function getDemoResult() {
  const pick = DEMO_RESULTS[Math.floor(Math.random() * DEMO_RESULTS.length)];
  return { ...pick, authority: AUTHORITY_MAP[pick.category] || AUTHORITY_MAP['Other'], estimatedAffectedPeople: 30 + Math.floor(Math.random() * 150), source: 'demo' };
}

function getModel() {
  const { GoogleGenerativeAI } = require('@google/generative-ai');
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  return genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
}

// ── Classify image-based complaint ────────────────────────
async function classifyIssue(imageBase64, mimeType, description = '') {
  if (!process.env.GEMINI_API_KEY) return getDemoResult();
  try {
    const model = getModel();
    const prompt = `You are an expert society/civic infrastructure issue classifier for Indian residential societies.
Analyze the provided image${description ? ` and description: "${description}"` : ''}.

Return ONLY a valid JSON object (no markdown, no backticks) with these exact keys:
{
  "category": one of ["Road damage","Water leakage","Street lighting","Garbage","Drainage","Encroachment","Noise pollution","Security","Maintenance","Other"],
  "severity": one of ["Low","Medium","High","Critical"],
  "title": "concise 5-8 word issue title",
  "description": "2-3 sentence factual description",
  "confidence": integer 0-100,
  "department": "which society department or external authority should handle this",
  "estimatedAffectedPeople": integer estimate,
  "urgencyScore": integer 1-10
}`;
    const imagePart = { inlineData: { data: imageBase64, mimeType } };
    const result = await model.generateContent([prompt, imagePart]);
    const text = result.response.text().replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(text);
    return { ...parsed, authority: parsed.department || AUTHORITY_MAP[parsed.category] || AUTHORITY_MAP['Other'], source: 'gemini' };
  } catch (err) {
    console.error('Gemini classify error:', err.message);
    return getDemoResult();
  }
}

async function classifyTextOnly(title, description) {
  if (!process.env.GEMINI_API_KEY) return getDemoResult();
  try {
    const model = getModel();
    const prompt = `Classify this society complaint: Title: "${title}" Description: "${description}"
Return ONLY valid JSON: {"category":"...","severity":"...","title":"...","description":"...","confidence":85,"department":"...","urgencyScore":5,"estimatedAffectedPeople":50}
Categories: Road damage, Water leakage, Street lighting, Garbage, Drainage, Encroachment, Noise pollution, Security, Maintenance, Other
Severity: Low, Medium, High, Critical`;
    const result = await model.generateContent(prompt);
    const text = result.response.text().replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(text);
    return { ...parsed, authority: parsed.department || AUTHORITY_MAP[parsed.category] || AUTHORITY_MAP['Other'], source: 'gemini-text' };
  } catch {
    return getDemoResult();
  }
}

// ── Duplicate detection ───────────────────────────────────
async function detectDuplicate(newIssue, existingIssues) {
  if (!existingIssues.length) return { isDuplicate: false };
  // Simple geo + category proximity check (works without AI too)
  const nearby = existingIssues.filter(i => {
    if (i.category !== newIssue.category) return false;
    if (i.status === 'Resolved') return false;
    const dLat = Math.abs(i.lat - newIssue.lat);
    const dLng = Math.abs(i.lng - newIssue.lng);
    return dLat < 0.003 && dLng < 0.003; // ~300m radius
  });
  if (nearby.length > 0) {
    return { isDuplicate: true, duplicateOf: nearby[0].id, duplicateTitle: nearby[0].title, suggestion: `This looks similar to an existing report: "${nearby[0].title}". Consider upvoting it instead.` };
  }
  return { isDuplicate: false };
}

// ── Sentiment analysis ────────────────────────────────────
async function analyzeSentiment(text) {
  if (!process.env.GEMINI_API_KEY || !text) return { sentiment: 'Neutral', urgent: false };
  try {
    const model = getModel();
    const prompt = `Analyze sentiment of this complaint: "${text}". Return ONLY JSON: {"sentiment":"Positive|Neutral|Negative|Frustrated","urgent":true|false}`;
    const result = await model.generateContent(prompt);
    return JSON.parse(result.response.text().replace(/```json|```/g, '').trim());
  } catch {
    return { sentiment: 'Neutral', urgent: false };
  }
}

// ── Auto-draft response ───────────────────────────────────
async function draftResponse(issue) {
  if (!process.env.GEMINI_API_KEY) {
    return `Dear resident, thank you for reporting "${issue.title}". We have logged this as a ${issue.severity.toLowerCase()} priority ${issue.category.toLowerCase()} issue and routed it to ${issue.authority}. We expect resolution within 3-5 business days. Thank you for helping us maintain our community.`;
  }
  try {
    const model = getModel();
    const prompt = `Write a brief, professional 2-3 sentence acknowledgment response from a society management office to a resident who reported this issue: "${issue.title}" (Category: ${issue.category}, Severity: ${issue.severity}). Be warm and reassuring.`;
    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch {
    return `Thank you for reporting this issue. We have logged it and routed it to ${issue.authority} for resolution.`;
  }
}

// ── Predictive insights ───────────────────────────────────
async function generatePredictiveInsights(issues) {
  if (issues.length < 3) {
    return [{ title: 'Road damage likely to increase post-monsoon', description: 'Historical patterns suggest a 40% spike in road damage reports after heavy rainfall.', affectedArea: 'Block A-B junction', probability: 78, category: 'Road damage' }];
  }
  if (!process.env.GEMINI_API_KEY) {
    return [{ title: 'Water leakage trend rising', description: 'Increase in water-related complaints over recent weeks.', affectedArea: 'Block B', probability: 72, category: 'Water leakage' }];
  }
  try {
    const model = getModel();
    const summary = issues.slice(0, 20).map(i => `${i.category} (${i.severity})`).join(', ');
    const prompt = `Given these society complaints: ${summary}. Return JSON array of 3 predictive insights: [{"title":"...","description":"...","affectedArea":"...","probability":75,"category":"..."}]. No markdown.`;
    const result = await model.generateContent(prompt);
    return JSON.parse(result.response.text().replace(/```json|```/g, '').trim());
  } catch {
    return [];
  }
}

module.exports = { classifyIssue, classifyTextOnly, detectDuplicate, analyzeSentiment, draftResponse, generatePredictiveInsights, AUTHORITY_MAP };
