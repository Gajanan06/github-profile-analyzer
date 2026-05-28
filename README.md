# GitHub Profile Analyzer API
A backend service built using Node.js, Express.js, and MySQL that analyzes GitHub user profiles using the GitHub Public API and stores useful insights in a MySQL database.

## Features

- Fetch GitHub public profile data
- Store profile insights in MySQL
- Get all analyzed profiles
- Get single analyzed profile
- Prevent duplicate profile analysis
- Error handling for invalid GitHub usernames
- RESTful API architecture

## Tech Stack

- Node.js
- Express.js
- MySQL
- Axios
- GitHub Public API
- dotenv

## Folder Structure

project/
│
├── config/
├── controllers/
├── routes/
├── services/
├── models/
│
├── .env
├── server.js
├── package.json

## Installation

1. Clone repository

```bash
git clone <repo_url>
```

2. Install dependencies

```bash
npm install
```

3. Configure environment variables

Create a `.env` file and add:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=github_analyzer
GITHUB_TOKEN=your_token
```

4. Start server

```bash
npm run dev
```

## Database Schema

```sql
CREATE TABLE profiles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) UNIQUE,
    name VARCHAR(255),
    bio TEXT,
    public_repos INT,
    followers INT,
    following INT,
    avatar_url TEXT,
    profile_url TEXT,
    account_created_at DATETIME,
    analyzed_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

### Analyze GitHub Profile

POST `/api/github/:username`

Example:
```bash
/api/github/octocat
```

---

### Get All Profiles

GET `/api/profiles`

---

### Get Single Profile

GET `/api/profiles/:username`

## Sample Response

```json
{
  "success": true,
  "message": "Profile analyzed and stored successfully"
}
```

## Error Handling

- Invalid GitHub username → 404
- Duplicate profile → 409
- Internal server error → 500