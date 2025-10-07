# Excel Analytics Platform

A modern web application for analyzing Excel files with a React frontend and Node.js backend.

## Features

- 📊 Excel file upload and analysis
- 📈 Interactive data visualization
- 🎨 Modern, responsive UI
- ⚡ Real-time data processing
- 🔒 Secure file handling

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (for data storage)

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/excel-analytics-org/excel-analytics-platform.git
cd excel-analytics-platform
```

### 2. Install dependencies

Install both client and server dependencies:

```bash
# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
```

### 3. Environment Setup

Create environment files for both client and server:
 

**Client (.env file in client directory):**
```env
REACT_APP_API_URL=http://localhost:5000
```

### 4. Start the application

**Start the server:**
```bash
cd server
npm start
```

**Start the client (in a new terminal):**
```bash
cd client
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure

```
excel-analytics-platform/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── server.js
│   └── package.json
└── README.md
```

## Available Scripts

### Client
- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests

### Server
- `npm start` - Start the server
- `npm dev` - Start with nodemon (if available)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
