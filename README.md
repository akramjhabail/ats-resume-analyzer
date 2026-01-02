# ATS Resume Analyzer

A free, brutally honest resume analysis tool that helps job seekers optimize their resumes for Applicant Tracking Systems (ATS).

## 🎯 Features

- **Instant Resume Analysis** - Upload PDF/DOCX/TXT and get results in 10-15 seconds
- **ATS Score (0-100)** - Know exactly how ATS-friendly your resume is
- **Keyword Matching** - Compare your resume against job descriptions
- **Brutally Honest Feedback** - No fake positivity, real actionable advice
- **Quantified Achievement Detection** - See how many of your bullets have numbers
- **Action Verb Analysis** - Identify weak phrases to replace
- **Formatting Checker** - Detect ATS-unfriendly tables, graphics, columns
- **Free Unlimited Use** - No signup required, analyze as many times as you want

## 🚀 Live Demo

**Frontend:** [https://yoursite.vercel.app](https://yoursite.vercel.app)
**API:** [https://api.yoursite.com](https://api.yoursite.com)

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router
- Axios
- Lucide Icons

### Backend
- Node.js + Express
- Multer (file uploads)
- pdf-parse (PDF extraction)
- Mammoth (DOCX extraction)
- Anthropic Claude API (AI feedback)

## 📦 Installation

### Prerequisites
- Node.js 16+ installed
- npm or yarn
- Claude API key (optional, for AI feedback)

### Clone Repository
```bash
git clone https://github.com/yourusername/ats-resume-analyzer.git
cd ats-resume-analyzer
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with your configuration
npm start
```

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Add your ANTHROPIC_API_KEY to .env
npm start
```

## 🔑 Environment Variables

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ADSENSE_CLIENT=ca-pub-XXXXXXX
REACT_APP_GA_ID=G-XXXXXXX
```

### Backend (.env)
```
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
ANTHROPIC_API_KEY=your_key_here
MAX_REQUESTS_PER_HOUR=5
MAX_FILE_SIZE_MB=10
```

## 📂 Project Structure
```
ats-resume-analyzer/
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   └── utils/         # Utility functions
│   └── public/            # Static files
├── backend/               # Node.js backend
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── services/      # Business logic
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Express middleware
│   │   └── data/          # Static data (keywords, etc.)
│   └── uploads/           # Temporary file storage
└── blog-content/          # Blog markdown files
    └── posts/             # Individual blog posts
```

## 🧪 Testing
```bash
# Frontend
cd frontend
npm test

# Backend
cd backend
npm test
```

## 🚢 Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repo to Vercel
3. Add environment variables
4. Deploy

### Backend (Render)
1. Push code to GitHub
2. Create new Web Service on Render
3. Add environment variables
4. Deploy

## 💰 Monetization

- **AdSense Integration** - Display ads for revenue
- **No Premium Plans** - 100% free for users
- **Target Revenue:** $400-1000/month with 50K visitors

## 📝 License

MIT License - Free to use and modify

## 👤 Contact

- **Email:** rihanaar13@outlook.com
- **Phone:** +92 315 4437736

## 🤝 Contributing

Pull requests welcome! For major changes, please open an issue first.

## ⭐ Acknowledgments

- Anthropic Claude API for AI-powered feedback
- Open-source libraries used in this project