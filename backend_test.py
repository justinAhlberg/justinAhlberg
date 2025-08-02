import requests
import sys
import json
from datetime import datetime

class NeonPortfolioAPITester:
    def __init__(self, base_url="https://23fd826b-6034-4648-b3eb-8192492dac2a.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}" if endpoint else f"{self.api_url}/"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                    return True, response_data
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Error: {error_data}")
                except:
                    print(f"   Error: {response.text}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        return self.run_test("Root API Endpoint", "GET", "", 200)

    def test_initialize_data(self):
        """Test data initialization"""
        return self.run_test("Initialize Default Data", "POST", "initialize", 200)

    def test_get_profile(self):
        """Test getting profile data"""
        return self.run_test("Get Profile", "GET", "profile", 200)

    def test_get_skills(self):
        """Test getting skills data"""
        success, data = self.run_test("Get Skills", "GET", "skills", 200)
        if success and isinstance(data, list):
            print(f"   Found {len(data)} skills")
            if len(data) > 0:
                print(f"   Sample skill: {data[0].get('name', 'Unknown')} - {data[0].get('level', 0)}%")
        return success, data

    def test_get_projects(self):
        """Test getting projects data"""
        success, data = self.run_test("Get Projects", "GET", "projects", 200)
        if success and isinstance(data, list):
            print(f"   Found {len(data)} projects")
            if len(data) > 0:
                print(f"   Sample project: {data[0].get('title', 'Unknown')}")
        return success, data

    def test_get_featured_projects(self):
        """Test getting featured projects"""
        success, data = self.run_test("Get Featured Projects", "GET", "projects/featured", 200)
        if success and isinstance(data, list):
            print(f"   Found {len(data)} featured projects")
        return success, data

    def test_contact_form(self):
        """Test contact form submission"""
        contact_data = {
            "name": "Test User",
            "email": "test@example.com",
            "subject": "Test Message",
            "message": "This is a test message from the automated test suite."
        }
        success, data = self.run_test("Submit Contact Form", "POST", "contact", 200, contact_data)
        if success and data:
            print(f"   Contact message ID: {data.get('id', 'Unknown')}")
        return success, data

    def test_get_contact_messages(self):
        """Test getting contact messages"""
        success, data = self.run_test("Get Contact Messages", "GET", "contact", 200)
        if success and isinstance(data, list):
            print(f"   Found {len(data)} contact messages")
        return success, data

    def test_create_skill(self):
        """Test creating a new skill"""
        skill_data = {
            "name": "Test Skill",
            "level": 75,
            "category": "tools",
            "color": "#ff0000"
        }
        return self.run_test("Create New Skill", "POST", "skills", 200, skill_data)

    def test_create_project(self):
        """Test creating a new project"""
        project_data = {
            "title": "Test Project",
            "description": "This is a test project created by the automated test suite.",
            "tech_stack": ["Python", "FastAPI", "React"],
            "featured": False
        }
        return self.run_test("Create New Project", "POST", "projects", 200, project_data)

def main():
    print("🚀 Starting Neon Portfolio API Tests")
    print("=" * 50)
    
    tester = NeonPortfolioAPITester()
    
    # Test sequence
    print("\n📋 Running API endpoint tests...")
    
    # Basic endpoints
    tester.test_root_endpoint()
    
    # Initialize data first
    tester.test_initialize_data()
    
    # Test data retrieval
    tester.test_get_profile()
    tester.test_get_skills()
    tester.test_get_projects()
    tester.test_get_featured_projects()
    
    # Test contact functionality
    tester.test_contact_form()
    tester.test_get_contact_messages()
    
    # Test data creation
    tester.test_create_skill()
    tester.test_create_project()
    
    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed! Backend API is working correctly.")
        return 0
    else:
        print(f"⚠️  {tester.tests_run - tester.tests_passed} tests failed. Please check the issues above.")
        return 1

if __name__ == "__main__":
    sys.exit(main())