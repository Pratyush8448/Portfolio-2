import type { SkillGroup } from '../types'

export const skillGroups: SkillGroup[] = [
  { name: 'Languages', skills: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'SQL'] },
  { name: 'AI', skills: ['LangChain', 'RAG', 'NLP', 'OpenAI API', 'Google Gemini API', 'LLM integration', 'Prompt Engineering', 'Embeddings', 'EasyOCR', 'OpenCV'] },
  { name: 'ML', skills: ['Machine Learning', 'Scikit-learn', 'PyTorch', 'TensorFlow', 'LightGBM', 'XGBoost', 'Random Forest', 'Logistic Regression', 'KNN', 'SVM', 'TF-IDF', 'Text Classification', 'Feature Engineering', 'OneHotEncoding', 'StandardScaler', 'GridSearchCV', 'Model Evaluation', 'Macro F1 Score', 'Sparse Matrices'] },
  { name: 'Data', skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'EDA', 'Statistics', 'Data Wrangling', 'Parquet / PyArrow', 'OpenPyXL', 'PyPDF2', 'python-docx', 'Pillow', 'Excel', 'Jupyter'] },
  { name: 'Web', skills: ['FastAPI', 'Flask', 'Flask-Login', 'SQLAlchemy', 'Jinja2', 'Requests', 'React', 'Next.js', 'Vite', 'Tailwind CSS', 'Bootstrap', 'Framer Motion', 'Lottie', 'HTML', 'CSS', 'SQLite', 'MySQL', 'PostgreSQL'] },
  { name: 'DevOps', skills: ['AWS CodePipeline', 'CodeBuild', 'CodeDeploy', 'EC2', 'S3', 'IAM', 'Terraform', 'Terratest', 'Kubernetes', 'GitHub Actions', 'tfsec', 'Trivy', 'Sealed Secrets', 'Docker', 'Git', 'GitHub', 'Postman', 'Vercel', 'dotenv'] },
]