export interface Description { overview: string; highlights: string[] }

export const descriptions: Record<string, Description> = {
  'data-analyst-agent': {
    overview: 'An agent that answers data analysis questions written in plain English. You give it a question and a dataset, and a Gemini model, orchestrated with LangChain, writes Python code that is then run to produce the answer, including charts. It is built on FastAPI and deployed on Render.',
    highlights: [
      'Reads CSV, Excel, JSON, Parquet and image files',
      'Can scrape web pages for data when the question needs it',
      'Falls back across several Gemini models and API keys if one fails',
      'Runs generated code in a separate process with a time limit',
    ],
  },
  'virtual-teaching-assistant': {
    overview: "A teaching assistant API for IIT Madras' Tools in Data Science course. It uses retrieval augmented generation: it first finds the most relevant course content and Discourse discussions, then asks a language model to answer using that context, so replies stay close to the course material.",
    highlights: [
      'FAISS vector search over OpenAI embeddings',
      'Answers generated with GPT-4o mini through LangChain',
      'Accepts screenshots and reads their text with OCR',
      'Returns reference links to related Discourse posts',
    ],
  },
  'comment-category-prediction': {
    overview: 'A text classification project that sorts online comments into four categories. It combines the comment text with details such as votes and timestamps, then compares several models to find the one that handles the uneven class sizes best.',
    highlights: [
      'TF-IDF features from both words and characters',
      'Compared Logistic Regression, SGD and LightGBM',
      'LightGBM scored 0.83 macro F1, against 0.80 for Logistic Regression',
    ],
  },
  'qsar-fish-toxicity': {
    overview: 'A regression study that estimates how toxic a chemical is to fish (LC50) from its molecular descriptors. The notebook covers data cleaning, outlier analysis and a comparison of several regression models.',
    highlights: [
      'Missing values filled with the median, outliers checked with the IQR method',
      'Linear, regularised, tree based and support vector models compared',
      'Random Forest did best in the comparison, with an R² of about 0.57',
    ],
  },
  'flight-price-prediction': {
    overview: 'A regression project on Kaggle data that predicts the price of a flight ticket. It looks at how factors such as airline, route, duration and the number of days left before departure affect the fare.',
    highlights: ['Exploratory analysis of the pricing factors', 'Feature encoding and hyperparameter tuning'],
  },
  'eatery-rating-prediction': {
    overview: 'A project that predicts the customer rating of an eatery. It mixes structured details, such as category, location and rating count, with the text of reviews.',
    highlights: ['Text and tabular features used together', 'Several machine learning models compared'],
  },
  'customer-exit-prediction': {
    overview: 'A churn model that predicts whether a customer is likely to leave, using details such as country, age, credit score, account balance and activity status.',
    highlights: ['Exploratory analysis and categorical encoding', 'Model tuning with grid search'],
  },
  'placement-portal': {
    overview: 'A web application that manages campus recruitment in one place. Admins, companies and students each get their own dashboard, so a placement drive can be followed from approval to final selection.',
    highlights: [
      'Admins approve companies and placement drives',
      'Companies create drives and shortlist applicants',
      'Students upload resumes, apply and track their status',
      'Built with Flask, SQLAlchemy and Flask-Login',
    ],
  },
  'portfolio-website': {
    overview: 'A personal portfolio website that presents projects, skills and background, built with React and Tailwind CSS.',
    highlights: ['Animations made with Framer Motion and Lottie'],
  },
  'codepipeline-terraform': {
    overview: 'An automated delivery pipeline on AWS, described as code with Terraform. A push to GitHub triggers CodePipeline, which builds the application into a Docker image and deploys it.',
    highlights: [
      'Terraform organised into reusable modules',
      'CodeBuild and CodeDeploy stages with IAM roles and S3',
      'Infrastructure validated with Terratest',
    ],
  },
  'devsecops-github-actions': {
    overview: 'A CI/CD pipeline that builds security checks into delivery. On each run, GitHub Actions scans with Trivy, publishes a versioned Docker image and deploys it to Kubernetes on AWS.',
    highlights: [
      'Trivy scan before the image is published',
      'Secrets stored encrypted using Sealed Secrets',
      'Deployment manifest updated automatically with each new version',
    ],
  },
  'fynix-personal-finance': {
  overview: 'A comprehensive personal finance management system built with Flask that enables users to manage monthly finances, track expenses, allocate category-wise budgets, plan savings, and monitor their financial health through an intuitive dashboard. The application supports independent month-wise financial planning, budget validation, spending alerts, and financial summaries, with a modular architecture designed to support advanced analytics and future AI-powered financial insights.',
  highlights: [
    'Secure user authentication, profile management, and personalized currency preferences',
    'Independent monthly financial planning with income, pocket money, and target savings',
    'Category-wise monthly budgeting with allocation validation and spending limit alerts',
    'Expense tracking with category assignment, monthly filtering, and recent transaction history',
    'Interactive dashboard with financial summaries, category statistics, daily spending insights, and budget alerts',
    'Month and year selection for managing independent financial records and planning future months',
    'SQLAlchemy-based relational database architecture with Alembic migrations',
    'Planned analytics, spending trends, recurring transactions, financial goal tracking, and AI-powered budgeting recommendations',
  ],
},
}