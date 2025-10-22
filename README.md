#  AI Resume Analyzer (MERN + Gemini AI)

An **AI-powered Resume Analyzer** built using the **MERN stack (MongoDB, Express, React, Node.js)** and **Google Gemini AI API**.  
This web app allows users to upload their resumes (PDF format) and instantly get insights on how well their profile matches a specific job description — with match percentage, missing keywords, and personalized suggestions.

---

##  About the Project

Many job seekers struggle to understand whether their resume is suitable for a particular job.  
This project bridges that gap using **AI**.  

Users can upload their resume and paste a job description — and the system will:
- Analyze the resume using **Gemini AI**.
- Compare it with the job description.
- Show the **match percentage**, **missing keywords**, and **suggestions** for improvement.

This helps candidates fine-tune their resumes for better shortlisting chances.

---

##  Features

✅ Upload PDF Resume  
✅ Paste or Type Job Description  
✅ AI-powered Resume–Job Matching (via Gemini AI)  
✅ Displays Match Percentage, Missing Keywords & Suggestions  
✅ Beautiful UI built with Tailwind CSS + Framer Motion  
✅ MongoDB database integration for storing analysis  
✅ Fully responsive and modern interface  

---

##  Tech Stack

###  Frontend
- React.js  
- Tailwind CSS  
- Framer Motion  
- Axios  

###  Backend
- Node.js  
- Express.js  
- Multer (for file uploads)  
- pdf-parse (for reading PDF content)  
- Google Generative AI SDK (Gemini API)  
- MongoDB & Mongoose  

---

##  Setup Instructions

### 1️ Clone the repository
```bash
git clone https://github.com/tapan7847/Resume-Analyzer.git
cd Resume-Analyzer
```

### 2️ Backend Setup
```bash
cd Backend
npm install
```

#### Create a `.env` file inside `Backend/`
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_google_gemini_api_key
```

#### Run backend server:
```bash
npm start
```

---

### 3️ Frontend Setup
```bash
cd ../Frontend
npm install
npm run dev
```

Then open:  
 [http://localhost:5173](http://localhost:5173)

---

##  How It Works
1. The user uploads a resume (PDF).  
2. The backend extracts its text using **pdf-parse**.  
3. The extracted text and job description are sent to **Gemini AI**.  
4. Gemini analyzes and returns structured JSON with:
   - `match_percentage`
   - `missing_keywords`
   - `suggestions`
5. The frontend displays the results beautifully and stores them in **MongoDB** (optional).

---

##  Screenshots

###  Home Page
Upload your resume and paste the job description.  
```
![Home Page](./screenshots/home.png)
```

###  Result Page
View AI-generated match results and suggestions.  
```
![Result Page](./screenshots/result.png)
```

---

##  Deployment Guide

You can deploy the project as follows:

| Part | Platform | Description |
|------|-----------|-------------|
| **Frontend** | [Vercel](https://vercel.com) / [Netlify](https://www.netlify.com) | Deploy React frontend |
| **Backend** | [Render](https://render.com) / [Railway](https://railway.app) | Host Node.js API |
| **Database** | [MongoDB Atlas](https://www.mongodb.com/atlas) | Cloud MongoDB database |

---

##  API Endpoints

| Endpoint | Method | Description |
|-----------|---------|-------------|
| `/api/analyze` | POST | Upload resume & analyze it |
| `/api/last-analysis` | GET | Fetch last analysis result |
| `/api/test` | GET | Health check route |

---

##  Environment Variables

| Variable | Description |
|-----------|-------------|
| `PORT` | Backend port (default: 5000) |
| `MONGO_URI` | MongoDB connection string |
| `GEMINI_API_KEY` | Google Generative AI API key |

---

##  Future Enhancements

 Add user authentication (login/signup)  
 Show previous analysis history  
 Email summary of results to users  
 Support for DOCX resumes  
 Resume scoring visualizations with charts  
 Multi-language support  

---

## 🧑 Author

** Tapan Barik**  
 MERN Stack Developer | Passionate about AI & Web Applications  
 [your-email@example.com]  
 [https://github.com/TapanBarik](https://github.com/TapanBarik)

---


