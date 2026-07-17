/**
 * Learnova AI Personal Learning Mentor - AI Services Layer
 * 
 * Dynamic roadmap generation service mimicking Gemini API responses.
 */

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const aiService = {
  
  /**
   * Generates dynamic follow-up questions depending on matching keywords in goalText
   */
  async generateFollowUpQuestions(goalText) {
    await delay(500);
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
        },
        {
          id: 'q_career',
          question: 'What is your Java target application?',
          options: [
            { value: 'job', label: 'Spring Boot Backend Role', desc: 'Design server-side REST APIs' },
            { value: 'hobby', label: 'Desktop Programs / Android', desc: 'Understand core objects, generics, swing/FX' }
          ]
        }
      ];
    }

    if (lower.includes('python')) {
      return [
        {
          id: 'q_prog',
          question: 'What is your Python background?',
          options: [
            { value: 'none', label: 'Complete Beginner', desc: 'Never run a python script' },
            { value: 'basic', label: 'Intermediate Scripting', desc: 'Familiar with loops, writing helper functions' },
            { value: 'dev', label: 'Dev Porting to Python', desc: 'Solid software construction stats elsewhere' }
          ]
        },
        {
          id: 'q_hours',
          question: 'How many study hours can you block?',
          options: [
            { value: '5', label: '5 Hours / Week', desc: 'Casual checks' },
            { value: '15', label: '15 Hours / Week', desc: 'Structured weekly block' },
            { value: '30', label: '30+ Hours / Week', desc: 'Intensive Developer track' }
          ]
        },
        {
          id: 'q_career',
          question: 'Primary Python Career Objective',
          options: [
            { value: 'job', label: 'Django/Flask Web Backend', desc: 'Construct database links and route API models' },
            { value: 'hobby', label: 'Script automatons / Scraping', desc: 'Parse online libraries and files' }
          ]
        }
      ];
    }

    if (lower.includes('data') || lower.includes('science') || lower.includes('analyst') || lower.includes('analytics')) {
      return [
        {
          id: 'q_prog',
          question: 'What is your coding proficiency level?',
          options: [
            { value: 'none', label: 'Complete Beginner', desc: 'Never coding' },
            { value: 'basic', label: 'Basic Pandas / Excel', desc: 'Familiar with data grids, charts' },
            { value: 'dev', label: 'Data Engineer / SW Developer', desc: 'Manage SQL queries and data schemas' }
          ]
        },
        {
          id: 'q_hours',
          question: 'How many study hours can you support?',
          options: [
            { value: '5', label: '5 Hours / Week', desc: 'Light pace' },
            { value: '15', label: '15 Hours / Week', desc: 'Target study schedules' },
            { value: '30', label: '30+ Hours / Week', desc: 'Intensive analytic bootcamp' }
          ]
        },
        {
          id: 'q_career',
          question: 'Primary Analytic Target',
          options: [
            { value: 'job', label: 'Find a Data Scientist Job', desc: 'Create analytical notebooks and portfolios' },
            { value: 'hobby', label: 'Business Intelligence dashboarding', desc: 'Visualize sales, targets, metrics' }
          ]
        }
      ];
    }

    if (lower.includes('machine') || lower.includes('learning') || lower.includes('ai') || lower.includes('neural')) {
      return [
        {
          id: 'q_prog',
          question: 'Mathematics & Linear Algebra preparation?',
          options: [
            { value: 'none', label: 'Basic High School Maths', desc: 'Never run matrices operations' },
            { value: 'basic', label: 'College Level Calculus', desc: 'Understand differentiation, vector calculus basics' },
            { value: 'dev', label: 'Engineering math level', desc: 'Solid calculus algorithms understanding' }
          ]
        },
        {
          id: 'q_hours',
          question: 'Study commitments hours per week?',
          options: [
            { value: '5', label: '5 Hours / Week', desc: 'Gentle introduction' },
            { value: '15', label: '15 Hours / Week', desc: 'Balanced calibration' },
            { value: '30', label: '30+ Hours / Week', desc: 'Bootcamp ML certification' }
          ]
        },
        {
          id: 'q_career',
          question: 'Primary AI engineering Target',
          options: [
            { value: 'job', label: 'Deploy ML Classifier Models', desc: 'Work with Scikit-learn estimator blocks' },
            { value: 'hobby', label: 'Fine tune Neural Networks', desc: 'Play with Tensorflow or PyTorch weights' }
          ]
        }
      ];
    }

    // Default questionnaire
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

  /**
   * Generates Learner Profile, dynamic roadmaps, resources, and reasoning explanation
   */
  async generateLearnerProfileAndRoadmap(goalText, answers) {
    await delay(1200);
    const lower = goalText.toLowerCase();

    const studyHoursVal = answers.q_hours || '15';
    let hoursPerWeek = parseInt(studyHoursVal, 10);
    if (isNaN(hoursPerWeek)) hoursPerWeek = 15;
    
    const exp = answers.q_prog || 'none';
    const target = answers.q_career || 'job';

    // Duration calculation
    let estWeeks = 8;
    if (lower.includes('java') || lower.includes('machine') || lower.includes('learning')) {
      estWeeks = exp === 'none' ? 12 : exp === 'basic' ? 8 : 6;
    } else {
      estWeeks = exp === 'none' ? 8 : exp === 'basic' ? 6 : 4;
    }

    // Adjust scale based on study hours commitment
    if (hoursPerWeek <= 5) {
      estWeeks = Math.round(estWeeks * 1.5);
    } else if (hoursPerWeek >= 30) {
      estWeeks = Math.max(4, Math.round(estWeeks * 0.7));
    }

    const totalEstHours = estWeeks * hoursPerWeek;

    // Target completion Date offset
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + (estWeeks * 7));
    const targetDateStr = targetDate.toISOString().split('T')[0];

    // Determine category and compile dynamic roadmap array
    let roadmap = [];
    let strengths = [];
    let weaknesses = [];
    let pathDifficulty = 'Medium';
    let chosenExplain = '';

    if (lower.includes('java') || lower.includes('jdk') || lower.includes('spring')) {
      roadmap = this._buildJavaRoadmap(estWeeks);
      strengths = ['Logic Reasoning', 'OOP theory understanding'];
      weaknesses = ['Memory allocation (Stack/Heap)', 'Multithreaded synchronizers'];
      pathDifficulty = 'High (Strict Type system guidelines)';
      chosenExplain = `Java Developer syllabus compiled targeting OOP encapsulation, Collections framework, and Spring controllers.`;
    } 
    else if (lower.includes('python')) {
      roadmap = this._buildPythonRoadmap(estWeeks);
      strengths = ['Readability speed', 'Quick scripts execution'];
      weaknesses = ['Custom package scopes (Pip/Virtualenv)', 'Decorator parameters syntax'];
      pathDifficulty = 'Medium (Highly readable, dynamic syntax)';
      chosenExplain = `Python Developer syllabus compiled targeting lists comprehension, file parses, SQLite databases, and PIP modules.`;
    } 
    else if (lower.includes('data') && (lower.includes('science') || lower.includes('analyst') || lower.includes('analytics'))) {
      roadmap = this._buildDataScienceRoadmap(estWeeks);
      strengths = ['Visual diagrams reading', 'Critical analytics thinking'];
      weaknesses = ['Mathematical integrals', 'Pandas pivot table manipulation'];
      pathDifficulty = 'High (Combines stats calculus with codebase engineering)';
      chosenExplain = `Data Scientist syllabus compiled targeting Pandas grids, EDA graphs, probability theory, and regressions.`;
    } 
    else if (lower.includes('machine') || lower.includes('learning') || lower.includes('ai') || lower.includes('neural')) {
      roadmap = this._buildMachineLearningRoadmap(estWeeks);
      strengths = ['Vector arrays basics', 'Problem framing'];
      weaknesses = ['Matrix transposition calculus', 'Hyperparameter overfitting splits'];
      pathDifficulty = 'High (Heavy vectors multiplication math & statistics)';
      chosenExplain = `Machine Learning Engineer syllabus compiled targeting NumPy systems, Scikit-learn models, clustering, and neural layers.`;
    } 
    else if (lower.includes('web') || lower.includes('react') || lower.includes('javascript') || lower.includes('html') || lower.includes('css')) {
      roadmap = this._buildWebDevRoadmap(estWeeks);
      strengths = ['Visual design layouts', 'Logic structure'];
      weaknesses = ['DOM rendering triggers', 'Asynchronous Hooks callbacks'];
      pathDifficulty = 'Medium (Fast UI updates, high responsive dependencies)';
      chosenExplain = `Web Development syllabus compiled targeting semantic elements, layouts systems, ES6 scope, and React composition hooks.`;
    } 
    else {
      // General dynamic fallback
      roadmap = this._buildCustomRoadmap(goalText, estWeeks);
      strengths = ['Intent clarity', 'Curiosity'];
      weaknesses = ['Custom compilation dependencies', 'Integration architecture details'];
      pathDifficulty = 'Medium (Syllabus calibrated dynamically)';
      chosenExplain = `Custom learning path created dynamically for '${goalText}' compiling logical objectives step-by-step.`;
    }

    const learnerProfile = {
      goal: goalText,
      currentLevel: exp === 'none' ? 'Novice' : exp === 'basic' ? 'Intermediate Rookie' : 'Practitioner',
      strengths,
      weaknesses,
      estWeeks,
      totalEstHours,
      targetDateStr,
      confidenceScore: exp === 'none' ? 65 : exp === 'basic' ? 82 : 94,
      difficultyRating: pathDifficulty,
      recommendedPace: hoursPerWeek <= 5 ? 'Light Pace' : hoursPerWeek <= 15 ? 'Balanced Pace' : 'Intensive Sprint',
      careerReadinessScore: target === 'job' ? 70 : 40
    };

    const reasoning = {
      whyChosen: chosenExplain + ` Based on your committed pace of ${hoursPerWeek} hrs/week, we designed ${estWeeks} modules.`,
      whySkipped: `We bypassed legacy libraries and configurations, focusing directly on active hands-on scripting tasks.`,
      estExplanation: `We estimate ${estWeeks} weeks total (${totalEstHours} hours overall) to complete weekly modules and assignments without burning out.`,
      resourcesJustification: `Materials are balanced between official reference documents, video tutorial channels, and repository files.`
    };

    // Extract dynamic resources shelf & matching projects from the generated weekly modules!
    const resources = this._extractResources(roadmap);
    const projects = this._extractProjects(roadmap);

    return {
      learnerProfile,
      roadmap,
      reasoning,
      resources,
      projects
    };
  },

  /**
   * Adaptive compiler updates (reinforcement insertion)
   */
  async simulateAdaptiveOOPAdjustment(currentRoadmap) {
    await delay(900);
    const cloned = JSON.parse(JSON.stringify(currentRoadmap));

    const hasRevision = cloned.some(m => m.title.toLowerCase().includes('revision') || m.title.toLowerCase().includes('adaptive'));
    if (hasRevision) {
      return {
        adjusted: false,
        roadmap: cloned,
        message: "Your roadmap has already been adapted for conceptual reinforcement."
      };
    }

    const insertIdx = Math.min(2, cloned.length);
    const revisionWeek = {
      id: 'mod_adaptive_reinforcement',
      title: 'Week 3 Adaptive: Object-Oriented Abstraction & Execution Deep Dive',
      description: 'System-triggered reinforcement week targeting OOP, instances class objects, and asynchronous exceptions handling. Replaces standard timeline to secure core concepts.',
      completed: false,
      estimatedHours: 12,
      miniProject: 'Build complex entities hierarchy tracker interface',
      learningObjectives: [
        'Practice class prototypes / abstract blueprints structures',
        'Handle exceptions and check scopes variables',
        'Address core optimization debug logs'
      ],
      subtasks: [
        { title: 'Define custom prototype hierarchy matching base class definitions', completed: false },
        { title: 'Implement try-catch boundary logic for critical file parses', completed: false },
        { title: 'Compare speed profiles during object compilation loops', completed: false }
      ],
      resources: [
        { type: 'Documentation', title: 'Language OOP Specifications Guide', url: 'https://docs.oracle.com' },
        { type: 'Practice Website', title: 'Exercism OOP practice challenges', url: 'https://exercism.org' }
      ]
    };

    cloned.splice(insertIdx, 0, revisionWeek);

    // Re-adjust weeks indices string prefix
    const updatedRoadmap = cloned.map((m, index) => {
      const wNum = index + 1;
      if (m.title.startsWith('Week')) {
        const remaining = m.title.substring(m.title.indexOf(':'));
        return {
          ...m,
          title: `Week ${wNum}${remaining}`
        };
      }
      return m;
    });

    return {
      adjusted: true,
      roadmap: updatedRoadmap,
      message: "Detected weakness in abstraction syntax. Applied adaptive timeline modification: Inserted Week 3 Reinforcement deep-dive module."
    };
  },

  async generateWeeklyReview(roadmapName, completedPercentage) {
    await delay(500);
    return {
      title: 'Weekly AI Mentor Report Card',
      completedTasksPercentage: completedPercentage,
      summary: `You completed ${completedPercentage}% of your active target milestones this week. Outstanding consistency!`,
      strengths: ['Syntax readability', 'Environment setup'],
      improvements: ['OOP exceptions logic', 'Memory optimization parameters'],
      actionNudge: 'Spend 2 additional hours debugging variables scope closures before triggering complex tasks.'
    };
  },

  // 1. JAVA ROADMAP GENERATOR
  _buildJavaRoadmap(weeks) {
    const templates = [
      {
        title: 'Java Basics & JDK Runtime Setup',
        description: 'Install JDK, configure environment CLI variables, learn primitive types, operators, and compiling console files.',
        learningObjectives: ['Install and test Java Development Kit (JDK)', 'Understand primitive data types and conditionals'],
        miniProject: 'Console-based Arithmetic Calculator',
        estimatedHours: 8,
        subtasks: [
          { title: 'Setup JVM classpath in terminal environment variables', completed: false },
          { title: 'Write conditional controls sorting arrays variables', completed: false },
          { title: 'Compile and execute main method from command prompt CLI', completed: false }
        ],
        resources: [
          { type: 'Documentation', title: 'Oracle Java Platform Documentation', url: 'https://docs.oracle.com' },
          { type: 'YouTube', title: 'Java CLI Compilation Essentials', url: 'https://youtube.com' }
        ]
      },
      {
        title: 'Object-Oriented Programming (OOP) in Java',
        description: 'Define Java Classes, explore constructor arguments, methods overloading, inheritance, and access modifiers.',
        learningObjectives: ['Build robust OOP inheritance hierarchies', 'Implement encapsulation, getters/setters, and polymorphism'],
        miniProject: 'Interactive Library System Database Shell',
        estimatedHours: 12,
        subtasks: [
          { title: 'Implement subclasses overriding parent virtual methods', completed: false },
          { title: 'Apply private/protected access modifiers fields restrictions', completed: false }
        ],
        resources: [
          { type: 'Book', title: 'Head First Java - Classes & Inheritance Chapters', url: 'https://oreilly.com' },
          { type: 'Course', title: 'Java OOP Patterns on JetBrains Academy', url: 'https://hyperskill.org' }
        ]
      },
      {
        title: 'Java Collections Framework & Generics',
        description: 'Understand ArrayLists, HashMaps, HashSets, Iterator interfaces, and declaring type-safe Generics parameters.',
        learningObjectives: ['Utilize Collections grids optimally', 'Avoid runtime ClassCastException errors using Generics'],
        miniProject: 'Student Records Directory using HashMaps API',
        estimatedHours: 10,
        subtasks: [
          { title: 'Compare lookup performance between lists and map entries subsets', completed: false },
          { title: 'Implement custom Comparator sorting student indices arrays', completed: false }
        ],
        resources: [
          { type: 'Documentation', title: 'Baeldung Collections Guide', url: 'https://baeldung.com' },
          { type: 'GitHub', title: 'Awesome Java collections examples repository', url: 'https://github.com' }
        ]
      },
      {
        title: 'Exceptions Handling & Files I/O',
        description: 'Try-catch blocks, Checked vs Unchecked Exception types, custom exceptions, and parsing File buffers.',
        learningObjectives: ['Design error-resistant file loader scripts', 'Utilize try-with-resources auto-closers in FileOutputStream'],
        miniProject: 'Log Analytics File Parser Engine',
        estimatedHours: 15,
        subtasks: [
          { title: 'Handle checked IOException when buffering line readers', completed: false },
          { title: 'Define custom class extending Exception runtime models', completed: false }
        ],
        resources: [
          { type: 'Documentation', title: 'Java Exceptions Docs', url: 'https://docs.oracle.com' }
        ]
      }
    ];
    return this._scaleTemplates(templates, weeks);
  },

  // 2. PYTHON ROADMAP GENERATOR
  _buildPythonRoadmap(weeks) {
    const templates = [
      {
        title: 'Python Syntax & Environment Configurations',
        description: 'Install Python interpreter, setup PIP dependencies manager, study Variables, lists, loops, and custom functions.',
        learningObjectives: ['Manage Pip modules installations', 'Understand core python lists, dicts, arrays manipulations'],
        miniProject: 'Markdown CSV files parser helper',
        estimatedHours: 8,
        subtasks: [
          { title: 'Configure conda/virtualenv isolated directories', completed: false },
          { title: 'Write list comprehension mappings extracting odd numbers', completed: false }
        ],
        resources: [
          { type: 'Documentation', title: 'Official Python Tutorial', url: 'https://python.org' },
          { type: 'YouTube', title: 'Python environment setup configurations guides', url: 'https://youtube.com' }
        ]
      },
      {
        title: 'Object-Oriented Python (Classes & Methods)',
        description: 'Create custom classes objects, constructors variables (__init__), method binding, and inheritance properties.',
        learningObjectives: ['Build modular class objects', 'Implement custom magic dunder methods'],
        miniProject: 'Command-line text RPG battle simulator game',
        estimatedHours: 10,
        subtasks: [
          { title: 'Implement class blueprints initializing default attributes', completed: false },
          { title: 'Code custom __str__ and __repr__ functions details', completed: false }
        ],
        resources: [
          { type: 'Book', title: 'Fluent Python - OOP magic methods custom details', url: 'https://oreilly.com' }
        ]
      },
      {
        title: 'Pip modules & HTTP API integrations',
        description: 'Query API endpoints using Requests package, decode JSON files, and save outputs locally.',
        learningObjectives: ['Operate requests calls reliably', 'Decode nested JSON parameters'],
        miniProject: 'Command Line Weather Forecast scraper tracker',
        estimatedHours: 12,
        subtasks: [
          { title: 'Execute HTTP get requests catching error status codes', completed: false },
          { title: 'Parse response text content and format outputs into markdown', completed: false }
        ],
        resources: [
          { type: 'Documentation', title: 'Requests Library Docs', url: 'https://requests.readthedocs.io' }
        ]
      }
    ];
    return this._scaleTemplates(templates, weeks);
  },

  // 3. DATA SCIENCE ROADMAP GENERATOR
  _buildDataScienceRoadmap(weeks) {
    const templates = [
      {
        title: 'Python for Data Analysis: NumPy & Pandas',
        description: 'Format data grids using Pandas DataFrames, index row subsets, handle null cells, and slice column arrays.',
        learningObjectives: ['Manipulate dataset grids using Pandas slices', 'Impute null values using column means'],
        miniProject: 'Customer Churn CSV Data Cleaner script',
        estimatedHours: 10,
        subtasks: [
          { title: 'Impute missing values using dataset median columns', completed: false },
          { title: 'Index specific pandas rows slices using group-bys indicators', completed: false }
        ],
        resources: [
          { type: 'Documentation', title: 'Pandas user guide cheatsheet', url: 'https://pandas.pydata.org' },
          { type: 'Course', title: 'Kaggle Intro to Data Wrangling', url: 'https://kaggle.com' }
        ]
      },
      {
        title: 'Exploratory Data Analysis: Visualizations',
        description: 'Plot data correlations profiles using Matplotlib and Heatmaps Seaborn layouts.',
        learningObjectives: ['Create statistics visuals highlighting distributions', 'Analyze correlations matrix figures'],
        miniProject: 'Sales KPI Distribution Analysis Graph Dashboard',
        estimatedHours: 12,
        subtasks: [
          { title: 'Configure subplots formatting distribution trends charts', completed: false },
          { title: 'Plot Seaborn heatmaps depicting correlations strengths', completed: false }
        ],
        resources: [
          { type: 'YouTube', title: 'EDA and Data Visualization with Seaborn', url: 'https://youtube.com' }
        ]
      },
      {
        title: 'Probability Mathematics & Hypothesis testing',
        description: 'Explore statistical distributions: Normal, binomial, hypothesis testings, p-values bounds, and regressions math.',
        learningObjectives: ['Design p-value hypothesis statistics models', 'Conduct A/B testing validations'],
        miniProject: 'A/B Study Conversion Rates validation notebook',
        estimatedHours: 15,
        subtasks: [
          { title: 'Formulate null and alternative statistical hypotheses tests', completed: false },
          { title: 'Compute z-scores bounds validating statistical significance factors', completed: false }
        ],
        resources: [
          { type: 'Book', title: 'Intro to Statistical Learning in Python', url: 'https://statlearning.com' }
        ]
      }
    ];
    return this._scaleTemplates(templates, weeks);
  },

  // 4. MACHINE LEARNING ROADMAP GENERATOR
  _buildMachineLearningRoadmap(weeks) {
    const templates = [
      {
        title: 'NumPy Array calculations & Linear Algebra math',
        description: 'Establish linear algebra foundations: Vectors dot products, matrix transposition, scaling, and NumPy mathematical expressions.',
        learningObjectives: ['Understand vector dot products variables', 'Operate NumPy calculations calculations without loops'],
        miniProject: 'Custom matrices multipliers scripts from scratch',
        estimatedHours: 10,
        subtasks: [
          { title: 'Execute matrix vector multiplications using numpy arrays', completed: false },
          { title: 'Formulate scaling calculations normalizations patterns', completed: false }
        ],
        resources: [
          { type: 'Documentation', title: 'NumPy Getting Started Docs', url: 'https://numpy.org' },
          { type: 'YouTube', title: '3Blue1Brown Linear Algebra concepts', url: 'https://youtube.com' }
        ]
      },
      {
        title: 'Supervised Learning Algorithms: Fitting Regressors',
        description: 'Initialize Scikit-Learn algorithms: Fits Linear regressions, Support Vector Classifiers, and Decision logic Trees.',
        learningObjectives: ['Instantiate Scikit-Learn model estimator elements', 'Diagnose overfitting vs underfitting plots'],
        miniProject: 'Housing Prices Predictor model',
        estimatedHours: 15,
        subtasks: [
          { title: 'Conduct train/test split partitioning validation datasets', completed: false },
          { title: 'Fit LinearRegression models monitoring predictions errors', completed: false }
        ],
        resources: [
          { type: 'Documentation', title: 'Scikit-Learn user guide estimators tutorials', url: 'https://scikit-learn.org' },
          { type: 'Course', title: 'Andrew Ng Machine Learning Specialization', url: 'https://coursera.org' }
        ]
      },
      {
        title: 'Model Tuning & Hyperparameter GridSearchCV',
        description: 'Train models validation techniques: K-Fold cross validation, precision-recall curve calculations, and GridSearchCV tuning loops.',
        learningObjectives: ['Optimize hyperparameters configurations', 'Analyze classifiers confusion matrix scores'],
        miniProject: 'Wine Classifications Quality Tuning optimizer',
        estimatedHours: 12,
        subtasks: [
          { title: 'Execute GridSearch loops discovering weight coefficients parameters', completed: false },
          { title: 'Evaluate precision curves monitoring classifier boundaries', completed: false }
        ],
        resources: [
          { type: 'Documentation', title: 'Scikit-Learn GridSearchCV reference documentation', url: 'https://scikit-learn.org' }
        ]
      }
    ];
    return this._scaleTemplates(templates, weeks);
  },

  // 5. WEB DEVELOPMENT ROADMAP GENERATOR
  _buildWebDevRoadmap(weeks) {
    const templates = [
      {
        title: 'HTML5 Semantics & Responsive Layout essentials',
        description: 'Configure HTML semantic blocks structure, inspect styling values, and arrange elements layouts dynamically.',
        learningObjectives: ['Structure HTML pages accessibility layouts', 'Position objects using Flexbox grids'],
        miniProject: 'Profile Cards Showcase page',
        estimatedHours: 8,
        subtasks: [
          { title: 'Build responsive grids positioning profiles inputs', completed: false },
          { title: 'Apply semantic tags blocks separating page areas', completed: false }
        ],
        resources: [
          { type: 'Documentation', title: 'MDN HTML Semantics Guide', url: 'https://developer.mozilla.org' },
          { type: 'YouTube', title: 'CSS Grid layouts step-by-step', url: 'https://youtube.com' }
        ]
      },
      {
        title: 'JS Core Scope & APIs fetching',
        description: 'Learn javascript: block scope variable parameters, classes constructors, and async files fetch calls.',
        learningObjectives: ['Execute requests using Promises async syntax', 'Leverage prototype inheritances models'],
        miniProject: 'Task Manager array manipulator',
        estimatedHours: 12,
        subtasks: [
          { title: 'Retrieve json file content decoding arrays lists', completed: false },
          { title: 'Implement modular class structures tracking progress counters', completed: false }
        ],
        resources: [
          { type: 'Book', title: 'Eloquent JavaScript specifications guides', url: 'https://eloquentjavascript.net' }
        ]
      },
      {
        title: 'React Fundamentals: Functional Components Hooks',
        description: 'Establish React app workspaces: composition components architecture, Props pass rules, and State tracking using useState.',
        learningObjectives: ['Maintain React states reactive variables', 'Mount side effect blocks within useEffect controls'],
        miniProject: 'Personal habit tracking dashboard',
        estimatedHours: 15,
        subtasks: [
          { title: 'Establish new Vite React setup files', completed: false },
          { title: 'Map nested state arrays values into React components list', completed: false }
        ],
        resources: [
          { type: 'Documentation', title: 'React Official beta documentation', url: 'https://react.dev' }
        ]
      }
    ];
    return this._scaleTemplates(templates, weeks);
  },

  // 6. GENERAL FALLBACK ROADMAP GENERATOR
  _buildCustomRoadmap(topic, weeks) {
    const templates = [
      {
        title: `Core Foundations of ${topic}`,
        description: `Install compilers, establish local directory structures, and setup variables parameters targeting ${topic}.`,
        learningObjectives: [`Calibrate runtime requirements for ${topic}`, 'Understand basic syntax keywords rules'],
        miniProject: `${topic} Setup validator tool`,
        estimatedHours: 8,
        subtasks: [
          { title: `Setup developer workspace environments for ${topic}`, completed: false },
          { title: `Write simple hello world execution script in ${topic}`, completed: false }
        ],
        resources: [
          { type: 'Documentation', title: `Getting Started Guide for ${topic}`, url: 'https://google.com' }
        ]
      },
      {
        title: `Intermediate Abstractions & Workflows in ${topic}`,
        description: `Create classes objects, write data handlers, and process custom exceptions inside ${topic}.`,
        learningObjectives: [`Handle error conditions logic for ${topic}`, `Implement classes structures encapsulating functions`],
        miniProject: `${topic} Directory Manager application`,
        estimatedHours: 12,
        subtasks: [
          { title: `Define classes objects organizing parameter values in ${topic}`, completed: false },
          { title: `Write Exception handling scopes protecting execution loops`, completed: false }
        ],
        resources: [
          { type: 'YouTube', title: `${topic} Core Concepts analysis crash course`, url: 'https://youtube.com' }
        ]
      },
      {
        title: `Complex Deployments & Scaling with ${topic}`,
        description: `Write automated tests configurations, locate execution bottlenecks, and structure portfolio code for ${topic}.`,
        learningObjectives: [`Benchmark performance metrics inside ${topic}`, 'Implement validations assertions check'],
        miniProject: `${topic} Automated testing dashboard suite`,
        estimatedHours: 15,
        subtasks: [
          { title: `Structure custom test runs checking ${topic} outputs`, completed: false },
          { title: `Speed up calculations iteration speeds loops`, completed: false }
        ],
        resources: [
          { type: 'GitHub', title: `Awesome ${topic} libraries references list`, url: 'https://github.com' }
        ]
      }
    ];
    return this._scaleTemplates(templates, weeks);
  },

  // Internal Helper: scaling templates arrays size dynamically
  _scaleTemplates(templates, weeks) {
    const roadmap = [];
    for (let i = 0; i < weeks; i++) {
      const base = templates[i % templates.length];
      const weekNum = i + 1;
      // Deep clone template
      const item = JSON.parse(JSON.stringify(base));
      item.id = `mod_${weekNum}`;
      item.title = `Week ${weekNum}: ${item.title}`;
      roadmap.push(item);
    }
    return roadmap;
  },

  // Internal Helper: Extracting unique resources from generated modules
  _extractResources(roadmap) {
    const resourceMap = {};
    roadmap.forEach(m => {
      if (m.resources) {
        m.resources.forEach(r => {
          resourceMap[r.title] = {
            category: r.type || 'Documentation',
            title: r.title,
            url: r.url,
            desc: `Reference source curated for ${m.title.substring(m.title.indexOf(':') + 1).trim()}`
          };
        });
      }
    });

    const resources = Object.values(resourceMap);
    if (resources.length > 0) return resources.slice(0, 4);

    return [
      { category: 'Documentation', title: 'Language Specifications Guide', url: '#', desc: 'Reference specs sheets.' }
    ];
  },

  // Internal Helper: Extracting dynamic project boards items from generated modules
  _extractProjects(roadmap) {
    const difficulties = ['Beginner', 'Intermediate', 'Advanced'];
    return roadmap.map((m, index) => {
      const diff = difficulties[index % difficulties.length];
      return {
        difficulty: diff,
        title: m.miniProject || 'Custom Syllabus challenge task',
        skills: m.learningObjectives ? m.learningObjectives.join(', ') : 'Syntax concepts',
        time: `${m.estimatedHours || 10} hours`,
        value: diff === 'Advanced' ? 'Outstanding portfolio asset' : diff === 'Intermediate' ? 'High value project' : 'Medium concepts demo'
      };
    }).slice(0, 3);
  }
};
