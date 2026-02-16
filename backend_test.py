import requests
import sys
import json
from datetime import datetime

class GymAPITester:
    def __init__(self, base_url="https://resort-hero-launch.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}" if endpoint else self.api_url
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            print(f"   Status: {response.status_code}")
            success = response.status_code == expected_status
            
            if success:
                self.tests_passed += 1
                print(f"✅ Passed")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                    return True, response_data
                except:
                    print(f"   Response: {response.text[:200]}...")
                    return True, {}
            else:
                self.failed_tests.append({
                    'test': name,
                    'expected': expected_status,
                    'actual': response.status_code,
                    'response': response.text[:500]
                })
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                return False, {}

        except requests.exceptions.Timeout:
            print(f"❌ Failed - Request timeout")
            self.failed_tests.append({'test': name, 'error': 'timeout'})
            return False, {}
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({'test': name, 'error': str(e)})
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_status_endpoints(self):
        """Test status check endpoints"""
        # Test GET status (should work even if empty)
        get_success, _ = self.run_test("Get Status Checks", "GET", "status", 200)
        
        # Test POST status
        test_data = {
            "client_name": f"test_client_{datetime.now().strftime('%H%M%S')}"
        }
        post_success, response = self.run_test(
            "Create Status Check", 
            "POST", 
            "status", 
            200, 
            data=test_data
        )
        
        return get_success and post_success

    def test_contact_endpoints(self):
        """Test contact form endpoints"""
        # Test GET contact submissions
        get_success, _ = self.run_test("Get Contact Submissions", "GET", "contact", 200)
        
        # Test POST contact form
        test_contact = {
            "name": "Marcus Johnson",
            "email": "marcus@example.com", 
            "phone": "+1234567890",
            "message": "I'm interested in personal training sessions at IronForge Fitness."
        }
        post_success, response = self.run_test(
            "Submit Contact Form",
            "POST",
            "contact",
            200,
            data=test_contact
        )
        
        return get_success and post_success

    def print_summary(self):
        """Print test summary"""
        print(f"\n{'='*60}")
        print(f"📊 BACKEND API TEST SUMMARY")
        print(f"{'='*60}")
        print(f"Tests Run: {self.tests_run}")
        print(f"Tests Passed: {self.tests_passed}")
        print(f"Tests Failed: {self.tests_run - self.tests_passed}")
        print(f"Success Rate: {(self.tests_passed/self.tests_run*100):.1f}%" if self.tests_run > 0 else "0%")
        
        if self.failed_tests:
            print(f"\n❌ FAILED TESTS:")
            for fail in self.failed_tests:
                if 'error' in fail:
                    print(f"  • {fail.get('test', 'Unknown')}: {fail['error']}")
                else:
                    print(f"  • {fail.get('test', 'Unknown')}: Expected {fail.get('expected')}, got {fail.get('actual')}")
        
        return self.tests_run == self.tests_passed

def main():
    print("🚀 Starting IronForge Fitness Website Backend API Tests")
    print("=" * 60)
    
    tester = GymAPITester()
    
    # Run all tests
    root_ok = tester.test_root_endpoint()
    status_ok = tester.test_status_endpoints()
    contact_ok = tester.test_contact_endpoints()
    
    # Print summary
    all_passed = tester.print_summary()
    
    return 0 if all_passed else 1

if __name__ == "__main__":
    sys.exit(main())