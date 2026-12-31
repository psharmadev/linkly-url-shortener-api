
# 🔗 Linkly – URL Shortener REST API

A RESTful URL Shortener API built using **Node.js, Express.js, and MongoDB Atlas**. Linkly allows users to create short URLs, manage custom aliases, track link clicks, view analytics, and configure URL expiration.

## 🚀 Features

- **URL Shortening:** Convert long URLs into short, shareable links.
- **Custom Aliases:** Create personalized short URLs.
- **URL Redirection:** Automatically redirect short URLs to their original destinations.
- **Click Tracking:** Track the number of clicks using MongoDB atomic updates.
- **URL Management:** Retrieve, search, and delete shortened URLs.
- **Pagination:** Retrieve URLs using configurable page and limit parameters.
- **URL Analytics:** View individual URL statistics and overall application analytics.
- **URL Expiration:** Set expiration dates for shortened URLs.
- **Input Validation:** Validate incoming requests using Zod.
- **Rate Limiting:** Protect API endpoints against excessive requests.
- **Error Handling:** Consistent API error responses.
- **Automated Testing:** Test API functionality using Jest and Supertest.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| Zod | Request validation |
| Express Rate Limit | API rate limiting |
| Helmet | HTTP security headers |
| CORS | Cross-origin resource sharing |
| Jest | Automated testing |
| Supertest | HTTP endpoint testing |
| Postman | API testing and documentation |

## 📁 Project Structure

```text
linkly-url-shortener-api/
│
├── src/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   └── url.controller.js
│   │
│   ├── middleware/
│   │   └── error.middleware.js
│   │
│   ├── models/
│   │   └── url.model.js
│   │
│   ├── routes/
│   │   └── url.routes.js
│   │
│   ├── services/
│   │   └── url.service.js
│   │
│   ├── validators/
│   │   └── url.validator.js
│   │
│   ├── app.js
│   └── server.js
│
├── tests/
│   └── health.test.js
│
├── postman/
│   └── Linkly.postman_collection.json
│
├── .env.example
├── .gitignore
├── jest.config.js
├── package.json
├── package-lock.json
└── README.md
```

*Note: Adjust the structure above to match your actual repository.*

## ⚙️ Installation and Setup

### Prerequisites

- Node.js (LTS version recommended)
- npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/psharmadev/linkly-url-shortener-api.git
```

### 2. Navigate to the project directory

```bash
cd linkly-url-shortener-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root.

```env
PORT=3000
MONGODB_URI=your_mongodb_atlas_connection_string
BASE_URL=http://localhost:3000
```

Replace the MongoDB connection string with your MongoDB Atlas connection string.

**Important:** Never commit your `.env` file or expose database credentials in your public repository.

### 5. Start the development server

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:3000
```

### 6. Start the production server

```bash
npm start
```

## 📌 API Documentation

**Base URL:**

```text
http://localhost:3000
```

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API health status |

### URL Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/urls` | Create a shortened URL |
| GET | `/api/urls` | Retrieve all URLs |
| GET | `/api/urls/:id` | Retrieve URL by MongoDB ID |
| DELETE | `/api/urls/:id` | Delete a shortened URL |

### URL Redirection

| Method | Endpoint | Description |
|---|---|---|
| GET | `/:code` | Redirect to original URL |

### Analytics

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/urls/:code/stats` | Retrieve individual URL statistics |
| GET | `/api/urls/analytics/overview` | Retrieve overall application analytics |

## 📝 API Request Examples

### 1. Create Short URL

**Request:**

```http
POST /api/urls
Content-Type: application/json
```

**Request Body:**

```json
{
  "originalUrl": "https://github.com",
  "customAlias": "mygithub"
}
```

**Example Response:**

```json
{
  "success": true,
  "message": "Short URL created successfully",
  "data": {
    "originalUrl": "https://github.com",
    "shortCode": "mygithub"
  }
}
```

*Response fields may vary slightly depending on your implementation.*

### 2. Create URL with Expiration

**Request Body:**

```json
{
  "originalUrl": "https://github.com",
  "customAlias": "temporary",
  "expiresAt": "2027-01-15T10:00:00.000Z"
}
```

### 3. Redirect to Original URL

**Request:**

```http
GET /mygithub
```

The API returns an HTTP `302 Found` redirect to the original URL.

### 4. Get All URLs

**Request:**

```http
GET /api/urls
```

### 5. Get URLs with Pagination

**Request:**

```http
GET /api/urls?page=1&limit=10
```

### 6. Search URLs

**Request:**

```http
GET /api/urls?search=mygithub
```

### 7. Get URL by ID

**Request:**

```http
GET /api/urls/YOUR_MONGODB_ID
```

### 8. Delete a Short URL

**Request:**

```http
DELETE /api/urls/YOUR_MONGODB_ID
```

### 9. Get Individual URL Statistics

**Request:**

```http
GET /api/urls/mygithub/stats
```

### 10. Get Overall Analytics

**Request:**

```http
GET /api/urls/analytics/overview
```

## 📊 Analytics

Linkly provides analytics at two levels.

### Individual URL Analytics

- Short code
- Original URL
- Total clicks
- Creation date
- Expiration date
- URL status

### Overall Application Analytics

- Total URLs created
- Total clicks
- Average clicks per URL
- Top five most popular URLs

## 🔐 Error Handling

The API uses appropriate HTTP status codes.

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 302 | Redirect |
| 400 | Invalid request or validation error |
| 404 | Resource not found |
| 409 | Duplicate alias or resource conflict |
| 410 | Short URL expired |
| 429 | Too many requests |
| 500 | Internal server error |

## 🧪 Testing

Linkly uses Jest and Supertest for automated testing.

### Run all tests

```bash
npm test
```

### Run tests in watch mode

```bash
npm run test:watch
```

The current automated test suite includes a health-check API test. Additional integration tests can be added for URL creation, redirection, analytics, and expiration.

## 📮 Postman Collection

The Linkly API Postman collection is available in the repository.

Import the collection from:

`postman/Linkly.postman_collection.json`

The collection includes requests for:

- Health check
- Create short URL
- Redirect URL
- Get all URLs
- Delete URL
- Individual URL analytics
- Overall analytics

The collection contains requests for testing URL creation, redirection, URL management, and analytics.

## 🏗️ Architecture

Linkly follows a layered backend architecture.

```text
           Client (Postman)
                  |
                  v
             Express Routes
                  |
                  v
               Controllers
                  |
                  v
                Services
                  |
                  v
             Mongoose Models
                  |
                  v
              MongoDB Atlas
```

### Architecture Responsibilities

- **Routes:** Define API endpoints.
- **Controllers:** Handle HTTP requests and responses.
- **Services:** Implement business logic.
- **Models:** Define MongoDB schemas.
- **Validators:** Validate incoming request data.
- **Middleware:** Handle errors and shared request processing.

## 🔮 Future Improvements

Potential enhancements for future versions:

- User authentication and authorization.
- User-specific URL management.
- QR code generation.
- Advanced click analytics.
- Geographic analytics.
- Redis caching for frequently accessed URLs.
- API versioning.
- Swagger/OpenAPI documentation.
- Cloud deployment.

## 👨‍💻 Author

**Prashant Sharma**

GitHub: [@psharmadev](https://github.com/psharmadev)

## 📄 License

This project is licensed under the MIT License.

---

⭐ If you find this project interesting, consider giving it a star!

**Built with ❤️ using Node.js, Express.js, and MongoDB.**
