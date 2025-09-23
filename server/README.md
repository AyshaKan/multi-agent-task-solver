# Multi-Agent Task Solver - Python Backend

This is the Python backend for the Multi-Agent Task Solver system, built with FastAPI and Socket.IO.

## 🚀 Features

- **FastAPI**: Modern, fast web framework for building APIs
- **Socket.IO**: Real-time bidirectional communication
- **Async/Await**: Full async support for high performance
- **Pydantic**: Data validation and serialization
- **CORS Support**: Cross-origin resource sharing enabled
- **Type Hints**: Full Python type annotations

## 📋 Prerequisites

- Python 3.8 or higher
- pip3 (Python package installer)

## 🛠️ Installation

1. **Install Python dependencies:**
   ```bash
   pip3 install -r requirements.txt
   ```

2. **Or use the root installation script:**
   ```bash
   npm run install-server
   ```

## 🏃‍♂️ Running the Server

### Development Mode (with auto-reload)
```bash
uvicorn main:socket_app --host 0.0.0.0 --port 3001 --reload
```

### Production Mode
```bash
python main.py
```

### Using npm scripts
```bash
npm run server
```

## 📡 API Endpoints

### POST /api/tasks
Creates a new task and returns the task ID and assigned agents.

**Request Body:**
```json
{
  "request": "Summarize the last 3 quarters' financial trends"
}
```

**Response:**
```json
{
  "taskId": "uuid-string",
  "agents": [
    {
      "id": "data-analyst",
      "name": "Data Analyst",
      "description": "Analyzes data and creates insights",
      "color": "#3B82F6",
      "icon": "📊"
    }
  ]
}
```

### GET /api/tasks/{taskId}
Retrieves task information and status.

**Response:**
```json
{
  "id": "uuid-string",
  "request": "Task description",
  "agents": ["data-analyst", "chart-creator"],
  "status": "completed",
  "createdAt": "2024-01-01T00:00:00",
  "result": { ... }
}
```

## 🔌 WebSocket Events

### Client → Server Events

#### `start-task`
Starts task execution for the specified task ID.

**Payload:**
```json
{
  "taskId": "uuid-string"
}
```

### Server → Client Events

#### `task-started`
Emitted when task execution begins.

**Payload:**
```json
{
  "taskId": "uuid-string",
  "agents": [
    {
      "id": "data-analyst",
      "name": "Data Analyst",
      "description": "Analyzes data and creates insights",
      "color": "#3B82F6",
      "icon": "📊"
    }
  ]
}
```

#### `agent-progress`
Emitted during agent execution to show progress.

**Payload:**
```json
{
  "taskId": "uuid-string",
  "agentId": "data-analyst",
  "status": "working",
  "message": "Data Analyst is processing data...",
  "progress": 60,
  "timestamp": "2024-01-01T00:00:00"
}
```

#### `agent-result`
Emitted when an agent completes its task.

**Payload:**
```json
{
  "taskId": "uuid-string",
  "agentId": "data-analyst",
  "status": "completed",
  "result": {
    "title": "Data Analysis Report",
    "content": "Detailed analysis results..."
  },
  "timestamp": "2024-01-01T00:00:00"
}
```

#### `task-completed`
Emitted when all agents complete and results are aggregated.

**Payload:**
```json
{
  "taskId": "uuid-string",
  "request": "Original task request",
  "agents": [...],
  "results": {
    "data-analyst": { "title": "...", "content": "..." },
    "chart-creator": { "title": "...", "content": "..." }
  },
  "completedAt": "2024-01-01T00:00:00"
}
```

#### `error`
Emitted when an error occurs.

**Payload:**
```json
{
  "message": "Error description"
}
```

## 🤖 Agent Types

The system includes 6 specialized agent types:

1. **Data Analyst** (`data-analyst`) - Analyzes data and creates insights
2. **Chart Creator** (`chart-creator`) - Creates visual charts and graphs
3. **Report Writer** (`report-writer`) - Writes comprehensive reports
4. **Research Agent** (`research-agent`) - Conducts research and gathers information
5. **Summary Agent** (`summary-agent`) - Creates summaries and key insights
6. **Task Manager** (`task-manager`) - Coordinates and manages task execution

## 🧠 Task Planning Logic

The system uses keyword-based planning to determine which agents should work on a task:

- **Financial keywords** → Data Analyst, Chart Creator, Report Writer
- **Research keywords** → Research Agent
- **Summary keywords** → Summary Agent
- **Visual keywords** → Chart Creator
- **Report keywords** → Report Writer
- **Default** → Research Agent, Summary Agent

## 🔧 Configuration

The server runs on:
- **Host**: 0.0.0.0 (all interfaces)
- **Port**: 3001
- **CORS**: Enabled for http://localhost:3000

## 📝 Development Notes

- The server uses in-memory storage (tasks dictionary)
- Agent work is simulated with realistic timing
- All responses include proper timestamps
- Error handling is implemented throughout
- Type hints are used for better code maintainability

## 🚀 Performance

- **Async/Await**: Non-blocking I/O operations
- **Concurrent Execution**: Multiple agents work in parallel
- **Efficient Data Structures**: Optimized for fast lookups
- **Minimal Dependencies**: Lightweight and fast startup
