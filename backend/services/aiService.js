const { OpenAI } = require('openai');

const apiKey = process.env.OPENAI_API_KEY || '';
let openai = null;

if (apiKey && apiKey !== 'your_openai_api_key_here') {
  openai = new OpenAI({ apiKey });
}

const MODEL_NAME = 'gpt-4o-mini';

const aiService = {
  /**
   * Generates dynamic questionnaire based on user goal topic query
   */
  async generateFollowUpQuestions(goalText) {
    if (!openai) {
      console.log('OpenAI not initialized or API key missing. Using custom question generator.');
      return this._mockQuestionsFallback(goalText);
    }

    try {
      const prompt = `You are a learning path planner. The user wants to learn about: "${goalText}".
Generate 2 to 3 deep follow-up questions to customize their learning roadmap.
Examine topics like skill level, committed hours per week, career objectives, or tooling experience.
Return ONLY a valid JSON object matching this structure:
{
  "questions": [
    {
      "id": "unique_question_id",
      "question": "Clear question text?",
      "options": [
        { "value": "option_value", "label": "Option Label", "desc": "Brief explanation of this option" }
      ]
    }
  ]
}`;

      const response = await openai.chat.completions.create({
        model: MODEL_NAME,
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' }
      });

      const parsed = JSON.parse(response.choices[0].message.content);
      return parsed.questions || this._mockQuestionsFallback(goalText);
    } catch (error) {
      console.error('OpenAI Error generating questions:', error.message);
      return this._mockQuestionsFallback(goalText);
    }
  },

  /**
   * Generates custom learner profiles, milestones, and reasoning guides
   */
  async generateLearnerProfileAndRoadmap(goalText, answers) {
    if (!openai) {
      console.log('OpenAI not initialized. Using custom roadmap builder.');
      return this._mockRoadmapFallback(goalText, answers);
    }

    try {
      const serializedAnswers = JSON.stringify(answers);
      const prompt = `You are an expert curriculum designer. Generate a personalized study syllabus for: Goal: "${goalText}" with options "${serializedAnswers}".
Create a detailed week-by-week learning roadmap with estimated hours, mini projects, subtasks, free learning resources (URLs), and reasoning summaries.

Return ONLY a valid JSON object matching the following structure:
{
  "learnerProfile": {
    "goal": "${goalText}",
    "currentLevel": "Beginner/Intermediate/Advanced",
    "strengths": ["list strengths"],
    "weaknesses": ["list potential bottlenecks"],
    "estWeeks": 6,
    "totalEstHours": 90,
    "targetDateStr": "YYYY-MM-DD",
    "confidenceScore": 85,
    "difficultyRating": "Medium",
    "recommendedPace": "Balanced Pace",
    "careerReadinessScore": 60
  },
  "roadmap": [
    {
      "id": "mod_1",
      "title": "Week 1: Module Name",
      "description": "Weekly module description.",
      "completed": false,
      "estimatedHours": 10,
      "miniProject": "Weekly Mini-project Title",
      "learningObjectives": ["objective 1", "objective 2"],
      "subtasks": [
        { "title": "Subtask detail 1", "completed": false, "completedAt": null },
        { "title": "Subtask detail 2", "completed": false, "completedAt": null }
      ],
      "resources": [
        { "type": "Documentation", "title": "Resource Name", "url": "https://resource-link.com" }
      ]
    }
  ],
  "reasoning": {
    "whyChosen": "Explain why this course of action fits their specific goals.",
    "whySkipped": "Explain what we bypassed and ignored map-wise.",
    "estExplanation": "Clarify how weekly hours and estimates are computed.",
    "resourcesJustification": "Explain why these resources are solid."
  },
  "resources": [
    { "category": "Documentation/Video", "title": "Main Resource Title", "url": "https://link.com", "desc": "Usefulness description" }
  ],
  "projects": [
    { "difficulty": "Beginner/Intermediate/Advanced", "title": "Project Name", "skills": "Skills list", "time": "12 hours", "value": "Relevance summary" }
  ]
}`;

      const response = await openai.chat.completions.create({
        model: MODEL_NAME,
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' }
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('OpenAI Error generating roadmap:', error.message);
      return this._mockRoadmapFallback(goalText, answers);
    }
  },

  /**
   * AI Chat Assistant with Message History Memory
   */
  async sendMessageToMentor(goalContext, chatHistory, userMessage) {
    if (!openai) {
       return this._mockChatFallback(goalContext, userMessage);
    }

    try {
      const systemPrompt = `You are Learnova AI, a professional, highly encouraging, and skilled learning mentor.
The user is currently pursuing the goal: "${goalContext.title || goalContext.topic}". Set level: "${goalContext.level}", Style: "${goalContext.learningStyle}".
Your duty is to answer questions, guide their learning journey, resolve code bugs, explain topics in depth with examples, prep them for interviews, and keep them motivated.
Be detailed, use clean markdown, format code blocks inside javascript/python blocks as needed, and justify why concepts work.
Never return generic boilerplate. Keep the advice focused, clear and personalized.`;

      const messages = [
        { role: 'system', content: systemPrompt },
        ...chatHistory.map(m => ({
          role: m.sender === 'user' ? 'user' : 'assistant',
          content: m.text
        })),
        { role: 'user', content: userMessage }
      ];

      const response = await openai.chat.completions.create({
        model: MODEL_NAME,
        messages: messages
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI Chat Error:', error.message);
      return `I ran into an issue communicating with my AI server (${error.message}). However, looking at your objective representing ${goalContext.topic}, try exploring the foundational APIs or reading standard developer docs!`;
    }
  },

  // Fallbacks:
  _mockQuestionsFallback(goalText) {
    const lower = goalText.toLowerCase();
    
    // Choose questions
    if (lower.includes('java')) {
      return [
        {
          id: 'q_prog',
          question: 'What is your current experience with Java syntax?',
          options: [
            { value: 'none', label: 'Complete Beginner', desc: 'No Java environment setup' },
            { value: 'basic', label: 'Basic OOP Concepts', desc: 'Understand variables, if-statements, console programs' },
            { value: 'dev', label: 'Experienced OOP Dev', desc: 'Currently work in Javascript or C#, want Java patterns' }
          ]
        },
        {
          id: 'q_hours',
          question: 'Weekly Study Commitment',
          options: [
            { value: '5', label: '5 Hours / Week', desc: 'Lightweight learning, part-time basics' },
            { value: '15', label: '15 Hours / Week', desc: 'Standard target curriculum focus' },
            { value: '30', label: '30+ Hours / Week', desc: 'Intensive Dev bootcamp pace' }
          ]
        }
      ];
    }
    return [
      {
        id: 'q_prog',
        question: 'Current software experience level?',
        options: [
          { value: 'none', label: 'Novice Beginner', desc: 'Never configured code environments' },
          { value: 'basic', label: 'Intermediate Coding', desc: 'Write simpler script files' },
          { value: 'dev', label: 'Advanced Software Engineer', desc: 'Experienced with core terminal commands' }
        ]
      },
      {
        id: 'q_hours',
        question: 'Study Commitment hours/week?',
        options: [
          { value: '5', label: '5 Hours / Week', desc: 'Casual reading' },
          { value: '15', label: '15 Hours / Week', desc: 'Standard target structure' },
          { value: '30', label: '30+ Hours / Week', desc: 'Intensive course sprint' }
        ]
      }
    ];
  },

  _mockRoadmapFallback(goalText, answers) {
    const studyHoursVal = answers.q_hours || '15';
    let hoursPerWeek = parseInt(studyHoursVal, 10) || 15;
    const estWeeks = 8;
    const totalEstHours = estWeeks * hoursPerWeek;
    
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + (estWeeks * 7));
    const targetDateStr = targetDate.toISOString().split('T')[0];

    const sampleRoadmap = [
      {
        id: 'mod_1',
        title: 'Week 1: Foundational Setup & Introduction',
        description: `Introductory patterns to master ${goalText} development parameters.`,
        completed: false,
        estimatedHours: hoursPerWeek,
        miniProject: 'Local Environment Validator Card',
        learningObjectives: ['Establish developer configurations', 'Write initial basic scripts'],
        subtasks: [
          { title: 'Setup sandbox runtime compiler tools', completed: false, completedAt: null },
          { title: 'Write conditional statement processing inputs', completed: false, completedAt: null }
        ],
        resources: [
          { type: 'Documentation', title: 'Official Quick Start Guide', url: 'https://google.com' }
        ]
      },
      {
        id: 'mod_2',
        title: 'Week 2: Control Logic Structures',
        description: `Structure object methods, parameters, and variable arrays in ${goalText}`,
        completed: false,
        estimatedHours: hoursPerWeek,
        miniProject: 'Data Aggregator Console',
        learningObjectives: ['Define collections lists', 'Configure error handler scopes'],
        subtasks: [
          { title: 'Implement arrays iteration loops', completed: false, completedAt: null },
          { title: 'Setup Exception catches for empty inputs', completed: false, completedAt: null }
        ],
        resources: [
          { type: 'Course', title: 'Core Syntax Tutorial', url: 'https://youtube.com' }
        ]
      }
    ];

    return {
      learnerProfile: {
        goal: goalText,
        currentLevel: 'Beginner',
        strengths: ['Analytical logic', 'Fast layout comprehension'],
        weaknesses: ['Advanced design patterns', 'Async synchronization concepts'],
        estWeeks,
        totalEstHours,
        targetDateStr,
        confidenceScore: 78,
        difficultyRating: 'Medium',
        recommendedPace: hoursPerWeek <= 10 ? 'Casual Pace' : 'Active Pace',
        careerReadinessScore: 50
      },
      roadmap: sampleRoadmap,
      reasoning: {
        whyChosen: `This curriculum structures ${goalText} concepts starting from setup to arrays operations.`,
        whySkipped: 'Bypassed legacy libraries configurations to prioritize practical projects.',
        estExplanation: `Designed week blocks matching ${hoursPerWeek} hours/week allocations.`,
        resourcesJustification: 'Reference docs provide verified definitions.'
      },
      resources: [
        { category: 'Documentation', title: 'Official Specifications', url: 'https://google.com', desc: 'Verified syntax guide.' }
      ],
      projects: [
        { difficulty: 'Beginner', title: 'Context Parser', skills: 'Syntax logic', time: '10 hours', value: 'High' }
      ]
    };
  },

  _mockChatFallback(goalContext, userMessage) {
    const query = userMessage.toLowerCase();
    const topicName = goalContext.title || goalContext.topic || 'your topic';

    if (query.includes('concept') || query.includes('explain') || query.includes('what is')) {
      return `In the context of **${topicName}**, this refers to the abstraction structure separating business logic from raw operations. For instance, creating modular functions allows you to run test runners without affecting configuration values! Let me know if you would like me to draft a quick example.`;
    }
    if (query.includes('code') || query.includes('write') || query.includes('debug')) {
      return `Here is a clean snippet illustrating that pattern in **${topicName}**:\n\n\`\`\`javascript\n// Reusable method structure\nconst executeAction = async (taskName) => {\n  try {\n    console.log("Staging execution for: " + taskName);\n    return { success: true, timestamp: new Date() };\n  } catch (err) {\n    return { success: false, error: err.message };\n  }\n};\n\`\`\`\n\nTry running this inside your local debugger, and tell me if you get any output logs!`;
    }
    return `As your AI learning coach for **${topicName}**, I can help you with programming syntax, project ideas, or interview prep. What specific topic should we explore next?`;
  }
};

module.exports = aiService;
