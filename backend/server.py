from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Models for Neon Portfolio App
class Profile(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str = "Christoffer Joakim Ahlberg"
    title: str = "Full Stack Developer"
    bio: str = "Passionate developer creating digital experiences with neon aesthetics"
    email: str = "christoffer.ahlberg@example.com"
    github: str = "https://github.com/christoffer-ahlberg"
    linkedin: str = "https://linkedin.com/in/christoffer-ahlberg"
    instagram: str = "https://instagram.com/lillabloggen10012024"
    location: str = "Stockholm, Sweden"
    created_at: datetime = Field(default_factory=datetime.utcnow)

class Skill(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    level: int = Field(ge=0, le=100)  # 0-100 percentage
    category: str  # "frontend", "backend", "tools", "design"
    color: str = "#00ff88"  # neon color for the skill

class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    tech_stack: List[str]
    github_url: Optional[str] = None
    live_url: Optional[str] = None
    image_url: Optional[str] = None
    featured: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: str
    message: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Create models for API requests
class ContactMessageCreate(BaseModel):
    name: str
    email: str
    subject: str
    message: str

class SkillCreate(BaseModel):
    name: str
    level: int = Field(ge=0, le=100)
    category: str
    color: str = "#00ff88"

class ProjectCreate(BaseModel):
    title: str
    description: str
    tech_stack: List[str]
    github_url: Optional[str] = None
    live_url: Optional[str] = None
    image_url: Optional[str] = None
    featured: bool = False

# API Routes
@api_router.get("/")
async def root():
    return {"message": "Welcome to Christoffer's Neon Portfolio API"}

# Profile Routes
@api_router.get("/profile", response_model=Profile)
async def get_profile():
    profile = await db.profile.find_one()
    if not profile:
        # Create default profile if none exists
        default_profile = Profile()
        await db.profile.insert_one(default_profile.dict())
        return default_profile
    return Profile(**profile)

@api_router.put("/profile", response_model=Profile)
async def update_profile(profile_data: Profile):
    existing = await db.profile.find_one()
    if existing:
        await db.profile.replace_one({"id": existing["id"]}, profile_data.dict())
    else:
        await db.profile.insert_one(profile_data.dict())
    return profile_data

# Skills Routes
@api_router.get("/skills", response_model=List[Skill])
async def get_skills():
    skills = await db.skills.find().to_list(1000)
    return [Skill(**skill) for skill in skills]

@api_router.post("/skills", response_model=Skill)
async def create_skill(skill_data: SkillCreate):
    skill = Skill(**skill_data.dict())
    await db.skills.insert_one(skill.dict())
    return skill

@api_router.delete("/skills/{skill_id}")
async def delete_skill(skill_id: str):
    result = await db.skills.delete_one({"id": skill_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Skill not found")
    return {"message": "Skill deleted successfully"}

# Projects Routes
@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    projects = await db.projects.find().sort("created_at", -1).to_list(1000)
    return [Project(**project) for project in projects]

@api_router.get("/projects/featured", response_model=List[Project])
async def get_featured_projects():
    projects = await db.projects.find({"featured": True}).sort("created_at", -1).to_list(1000)
    return [Project(**project) for project in projects]

@api_router.post("/projects", response_model=Project)
async def create_project(project_data: ProjectCreate):
    project = Project(**project_data.dict())
    await db.projects.insert_one(project.dict())
    return project

@api_router.delete("/projects/{project_id}")
async def delete_project(project_id: str):
    result = await db.projects.delete_one({"id": project_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"message": "Project deleted successfully"}

# Contact Routes
@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(message_data: ContactMessageCreate):
    message = ContactMessage(**message_data.dict())
    await db.contact_messages.insert_one(message.dict())
    return message

@api_router.get("/contact", response_model=List[ContactMessage])
async def get_contact_messages():
    messages = await db.contact_messages.find().sort("created_at", -1).to_list(1000)
    return [ContactMessage(**message) for message in messages]

# Initialize default data endpoint
@api_router.post("/initialize")
async def initialize_data():
    # Clear existing data
    await db.skills.delete_many({})
    await db.projects.delete_many({})
    
    # Create default skills
    default_skills = [
        {"name": "JavaScript", "level": 90, "category": "frontend", "color": "#f7df1e"},
        {"name": "React", "level": 85, "category": "frontend", "color": "#61dafb"},
        {"name": "Node.js", "level": 80, "category": "backend", "color": "#339933"},
        {"name": "Python", "level": 88, "category": "backend", "color": "#3776ab"},
        {"name": "FastAPI", "level": 82, "category": "backend", "color": "#009688"},
        {"name": "MongoDB", "level": 75, "category": "backend", "color": "#47a248"},
        {"name": "CSS3", "level": 85, "category": "frontend", "color": "#1572b6"},
        {"name": "Tailwind CSS", "level": 80, "category": "frontend", "color": "#06b6d4"},
        {"name": "Git", "level": 85, "category": "tools", "color": "#f05032"},
        {"name": "Docker", "level": 70, "category": "tools", "color": "#2496ed"},
        {"name": "UI/UX Design", "level": 75, "category": "design", "color": "#ff00ff"},
        {"name": "Figma", "level": 70, "category": "design", "color": "#f24e1e"}
    ]
    
    skills = [Skill(**skill_data) for skill_data in default_skills]
    await db.skills.insert_many([skill.dict() for skill in skills])
    
    # Create default projects
    default_projects = [
        {
            "title": "Neon Portfolio Website",
            "description": "A futuristic portfolio website with stunning neon effects and smooth animations. Built with modern web technologies and cyberpunk aesthetics.",
            "tech_stack": ["React", "FastAPI", "MongoDB", "Tailwind CSS"],
            "featured": True,
            "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=400&fit=crop"
        },
        {
            "title": "FrogChat - Ribbit Social Network",
            "description": "A playful social networking app for amphibian enthusiasts with real-time messaging, frog identification features, and pond location sharing.",
            "tech_stack": ["React Native", "Node.js", "Socket.io", "AI Vision"],
            "featured": True,
            "image_url": "https://images.unsplash.com/photo-1545006398-2cf47cd87b90?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxmcm9nfGVufDB8fHx8MTc1NDE1MjkyOXww&ixlib=rb-4.1.0&q=85"
        },
        {
            "title": "E-Commerce Platform",
            "description": "Full-stack e-commerce solution with user authentication, payment integration, and admin dashboard.",
            "tech_stack": ["React", "Node.js", "PostgreSQL", "Stripe API"],
            "featured": True,
            "image_url": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
        },
        {
            "title": "AI-Powered Chat Bot",
            "description": "Intelligent chatbot with natural language processing capabilities for customer support automation.",
            "tech_stack": ["Python", "TensorFlow", "Flask", "OpenAI API"],
            "featured": False,
            "image_url": "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&h=400&fit=crop"
        },
        {
            "title": "Real-time Analytics Dashboard",
            "description": "Interactive dashboard for monitoring business metrics with real-time data visualization and reporting features.",
            "tech_stack": ["Vue.js", "D3.js", "WebSocket", "Redis"],
            "featured": True,
            "image_url": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop"
        }
    ]
    
    projects = [Project(**project_data) for project_data in default_projects]
    await db.projects.insert_many([project.dict() for project in projects])
    
    return {"message": "Default data initialized successfully"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()