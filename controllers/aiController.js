const { GoogleGenerativeAI } = require("@google/generative-ai");
const Job = require("../models/Job");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const getGeminiResponse = async (prompt) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to process AI request");
  }
};

// 1. AI Resume Scoring
exports.scoreResume = async (req, res) => {
  try {
    const { profileData } = req.body; // e.g., skills, experience, education

    const prompt = `
      Act as an expert HR recruiter. Analyze the following user profile data and provide a resume score out of 100.
      Profile Data: ${JSON.stringify(profileData)}
      
      Respond STRICTLY with a JSON object in this format (no markdown code blocks, just pure JSON):
      {
        "score": 85,
        "strengths": ["Strong action verbs", "Good skills"],
        "improvements": ["Add more technical skills"]
      }
    `;

    const responseText = await getGeminiResponse(prompt);
    // Clean potential markdown blocks
    const cleanJson = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
    const result = JSON.parse(cleanJson);

    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Job Recommendation Engine
exports.recommendJobs = async (req, res) => {
  try {
    const { userSkills } = req.body;
    
    // Fetch all jobs to evaluate (in a real app, this should be paginated/filtered first)
    const jobs = await Job.find({}).limit(20);
    
    const prompt = `
      I have a user with these skills: ${userSkills.join(", ")}.
      Here is a list of available jobs:
      ${jobs.map(j => `ID: ${j._id}, Title: ${j.title}, Required Skills: ${(j.requirements || []).join(", ")}`).join("\n")}
      
      Pick the top 4 most suitable jobs for this user. 
      Respond STRICTLY with a JSON array of their IDs (no markdown code blocks, just pure JSON):
      ["id1", "id2", "id3", "id4"]
    `;

    const responseText = await getGeminiResponse(prompt);
    const cleanJson = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
    const recommendedIds = JSON.parse(cleanJson);

    // Fetch the detailed job objects for these IDs
    const recommendedJobs = jobs.filter(j => recommendedIds.includes(j._id.toString()));

    res.status(200).json({ success: true, data: recommendedJobs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. Skill Gap Analysis
exports.skillGapAnalysis = async (req, res) => {
  try {
    const { userSkills, jobRequirements } = req.body;

    const prompt = `
      A user has these skills: ${userSkills.join(", ")}.
      A job requires these skills: ${jobRequirements.join(", ")}.
      
      Calculate the match percentage, the matching skills they have, the missing skills they need, and a friendly recommendation.
      Respond STRICTLY with a JSON object in this format (no markdown code blocks, just pure JSON):
      {
        "matchPercentage": 75,
        "skillsHave": ["React", "Node.js"],
        "skillsMissing": ["AWS"],
        "recommendation": "Consider acquiring AWS to increase your chances by up to 25%."
      }
    `;

    const responseText = await getGeminiResponse(prompt);
    const cleanJson = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
    const result = JSON.parse(cleanJson);

    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4. ATS Scoring
exports.atsScore = async (req, res) => {
  try {
    const { profileData, jobDescription } = req.body;

    const prompt = `
      Act as an ATS (Applicant Tracking System). 
      Compare the following user profile with the job description and generate an ATS match score out of 100.
      
      User Profile: ${JSON.stringify(profileData)}
      Job Description: ${jobDescription}
      
      Respond STRICTLY with a JSON object in this format (no markdown code blocks, just pure JSON):
      {
        "score": 88,
        "message": "Your profile strongly matches this job profile."
      }
    `;

    const responseText = await getGeminiResponse(prompt);
    const cleanJson = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
    const result = JSON.parse(cleanJson);

    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
