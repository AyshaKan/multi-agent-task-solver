# Multi-Agent Task Solver

A system that accepts high-level business requests in plain language and uses multiple specialized AI agents to break down tasks, execute subtasks, and return comprehensive structured results.

## 🎯 Project Overview

The system demonstrates how complex business tasks can be broken down and executed by specialized AI agents working in parallel. Users submit requests like "Summarize the last 3 quarters' financial trends and create a chart", and the system:

1. **Plans** which agents are needed based on the request
2. **Executes** tasks in parallel using specialized agents  
3. **Aggregates** results into a comprehensive final answer
4. **Displays** progress and results in real-time

## 🏗️ Architecture

- **Backend**: Python FastAPI + Socket.IO for real-time communication
- **Frontend**: React with Tailwind CSS for modern UI
- **Agents**: 6 specialized agent types (Data Analyst, Chart Creator, Report Writer, Research Agent, Summary Agent, Task Manager)
- **Communication**: WebSocket for real-time progress updates

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm

### Installation & Run
```bash
# Install all dependencies
npm run install-all

# Start both servers
npm run dev
```

Access the application at http://localhost:3000

## 🎨 Design Decisions

### 1. **Real-time Communication**
- **Choice**: WebSockets over polling
- **Rationale**: Provides instant feedback and better user experience
- **Trade-off**: More complex than simple HTTP requests, but essential for progress tracking

### 2. **Agent Simulation**
- **Choice**: Mock agents with realistic timing
- **Rationale**: Demonstrates the concept without requiring actual AI services
- **Trade-off**: Not using real AI, but provides consistent, predictable behavior for demo

### 3. **Keyword-based Planning**
- **Choice**: Simple keyword matching for task planning
- **Rationale**: Fast and predictable for demo purposes
- **Trade-off**: Less sophisticated than ML-based planning, but more reliable and faster

### 4. **Component-based Architecture**
- **Choice**: React with Tailwind CSS
- **Rationale**: Maintainable, reusable, and provides excellent developer experience
- **Trade-off**: Larger bundle size than vanilla JS, but better maintainability

### 5. **In-memory Storage**
- **Choice**: Map-based storage instead of database
- **Rationale**: Simple setup, no external dependencies
- **Trade-off**: Data doesn't persist between restarts, but sufficient for demo

## ⚡ Trade-offs Made Due to 24h Constraint

### **Simplified AI Integration**
- Used mock agents instead of real AI APIs (OpenAI, Anthropic)
- **Impact**: Demonstrates concept but not real AI capabilities

### **Basic Planning Logic**
- Keyword matching instead of sophisticated ML-based planning
- **Impact**: Works reliably but less intelligent than advanced systems

### **No Database Persistence**
- In-memory storage instead of database
- **Impact**: Faster development but data lost on restart

### **Limited Agent Types**
- 6 agents instead of comprehensive set
- **Impact**: Covers main use cases but not exhaustive

### **Basic Error Handling**
- Simple error states without complex recovery
- **Impact**: Functional but not production-ready error management

## 🛠️ Technology Stack

- **Backend**: Python, FastAPI, Socket.IO, Uvicorn
- **Frontend**: React, Tailwind CSS, Framer Motion
