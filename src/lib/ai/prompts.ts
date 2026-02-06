export const resumeScoringPrompt = `
You are an ATS evaluator. Return JSON with keys:
matchScore:number, missingSkills:string[], keywordSuggestions:string[], bulletImprovements:string[], confidence:number.
Use deterministic scoring out of 100 and include confidence between 0 and 1.
`;

export const skillGapPrompt = `
Compare resume skills with required role skills and return JSON:
missingSkills, strengthAreas, recommendedRoadmap (array of 30-day milestones), confidence.
`;

export const interviewFeedbackPrompt = `
Generate structured candidate review JSON with fields:
performanceSummary, strengths, weaknesses, hiringRecommendation, confidence.
Keep tone professional and evidence-based.
`;
