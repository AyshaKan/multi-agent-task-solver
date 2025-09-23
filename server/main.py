
import asyncio
import uuid
from datetime import datetime
from typing import Dict, List, Optional

import socketio
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from constants import (
    AGENT_TYPES,
    CORS_ORIGINS,
    DEFAULT_AGENTS,
    ERROR_MESSAGES,
    PLANNING_KEYWORDS,
    RESULT_TEMPLATES,
    SERVER_HOST,
    SERVER_PORT,
    WORK_STEP_DELAY,
    AGENT_WORK_STEPS
)
from logger_config import get_logger

logger = get_logger(__name__)
app = FastAPI(
    title="Multi-Agent Task Solver API",
    description="Backend API for managing multi-agent task execution",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

sio = socketio.AsyncServer(cors_allowed_origins=CORS_ORIGINS)
socket_app = socketio.ASGIApp(sio, app)

tasks: Dict[str, dict] = {}

class TaskRequest(BaseModel):
    """Request model for creating a new task."""
    request: str

    class Config:
        """Pydantic configuration."""
        json_schema_extra = {
            "example": {
                "request": "Summarize the last 3 quarters' financial trends and create a chart"
            }
        }


class TaskResponse(BaseModel):
    """Response model for task creation."""
    taskId: str
    agents: List[dict]

    class Config:
        """Pydantic configuration."""
        json_schema_extra = {
            "example": {
                "taskId": "123e4567-e89b-12d3-a456-426614174000",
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
        }


def plan_task(user_request: str) -> List[str]:
    logger.info(f"Planning task for request: {user_request[:100]}...")
    
    request = user_request.lower()
    agents = []
    
    for keyword, agent_list in PLANNING_KEYWORDS.items():
        if keyword in request:
            agents.extend(agent_list)
            logger.debug(f"Matched keyword '{keyword}' -> agents: {agent_list}")
    
    agents = list(dict.fromkeys(agents))
    
    if not agents:
        agents = DEFAULT_AGENTS.copy()
        logger.info(f"No keywords matched, using default agents: {agents}")
    else:
        logger.info(f"Selected agents: {agents}")
    
    return agents

def generate_mock_result(agent_id: str) -> dict:
    logger.debug(f"Generating mock result for agent: {agent_id}")
    
    if agent_id not in AGENT_TYPES:
        logger.error(f"Unknown agent ID: {agent_id}")
        raise KeyError(f"Unknown agent ID: {agent_id}")
    
    if agent_id not in RESULT_TEMPLATES:
        logger.error(f"No result template found for agent: {agent_id}")
        raise KeyError(f"No result template found for agent: {agent_id}")
    
    agent = AGENT_TYPES[agent_id]
    template = RESULT_TEMPLATES[agent_id]
    timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    
    result = {
        'title': template['title'],
        'content': template['content_template'].format(
            agent_name=agent['name'],
            timestamp=timestamp
        )
    }
    
    logger.debug(f"Generated result for {agent_id}: {result['title']}")
    return result

async def simulate_agent_work(agent_id: str, task_id: str, sio_instance) -> dict:
    logger.info(f"Starting agent work simulation: {agent_id} for task {task_id}")
    
    if agent_id not in AGENT_TYPES:
        logger.error(f"Unknown agent ID: {agent_id}")
        raise KeyError(f"Unknown agent ID: {agent_id}")
    
    agent = AGENT_TYPES[agent_id]
    
    try:
        for step in AGENT_WORK_STEPS:
            message = step['message_template'].format(agent_name=agent['name'])
            
            progress_data = {
                'taskId': task_id,
                'agentId': agent_id,
                'status': step['status'],
                'message': message,
                'progress': step['progress'],
                'timestamp': datetime.now().isoformat()
            }
            
            logger.debug(f"Agent {agent_id} progress: {step['status']} - {step['progress']}%")
            await sio_instance.emit('agent-progress', progress_data)
            
            await asyncio.sleep(WORK_STEP_DELAY)
        
        result = generate_mock_result(agent_id)
        
        completion_data = {
            'taskId': task_id,
            'agentId': agent_id,
            'status': 'completed',
            'result': result,
            'timestamp': datetime.now().isoformat()
        }
        
        logger.info(f"Agent {agent_id} completed task {task_id}")
        await sio_instance.emit('agent-result', completion_data)
        
        return result
        
    except Exception as e:
        logger.error(f"Error in agent work simulation for {agent_id}: {str(e)}")
        raise

@app.post("/api/tasks", response_model=TaskResponse)
async def create_task(task_request: TaskRequest) -> TaskResponse:
    logger.info(f"Creating new task: {task_request.request[:100]}...")
    
    try:
        task_id = str(uuid.uuid4())
        agents = plan_task(task_request.request)
        
        task = {
            'id': task_id,
            'request': task_request.request,
            'agents': agents,
            'status': 'created',
            'createdAt': datetime.now().isoformat()
        }
        
        tasks[task_id] = task
        
        response = TaskResponse(
            taskId=task_id,
            agents=[{'id': agent_id, **AGENT_TYPES[agent_id]} for agent_id in agents]
        )
        
        logger.info(f"Task created successfully: {task_id} with {len(agents)} agents")
        return response
        
    except Exception as e:
        logger.error(f"Failed to create task: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=ERROR_MESSAGES['FAILED_TO_CREATE_TASK']
        )


@app.get("/api/tasks/{task_id}")
async def get_task(task_id: str) -> dict:
    logger.debug(f"Retrieving task: {task_id}")
    
    if task_id not in tasks:
        logger.warning(f"Task not found: {task_id}")
        raise HTTPException(
            status_code=404,
            detail=ERROR_MESSAGES['TASK_NOT_FOUND']
        )
    
    logger.debug(f"Task found: {task_id}")
    return tasks[task_id]

@sio.event
async def connect(sid, environ):
    logger.info(f"Client connected: {sid}")


@sio.event
async def disconnect(sid):
    logger.info(f"Client disconnected: {sid}")


@sio.event
async def start_task(sid, data):
    task_id = data.get('taskId')
    logger.info(f"Starting task execution: {task_id} for client: {sid}")
    
    if not task_id:
        logger.error("No taskId provided in start_task request")
        await sio.emit('error', {'message': ERROR_MESSAGES['INVALID_REQUEST']}, room=sid)
        return
    
    if task_id not in tasks:
        logger.warning(f"Task not found for execution: {task_id}")
        await sio.emit('error', {'message': ERROR_MESSAGES['TASK_NOT_FOUND']}, room=sid)
        return
    
    task = tasks[task_id]
    task['status'] = 'executing'
    task_started_data = {
        'taskId': task_id,
        'agents': [{'id': agent_id, **AGENT_TYPES[agent_id]} for agent_id in task['agents']]
    }
    
    logger.info(f"Task {task_id} started with {len(task['agents'])} agents")
    await sio.emit('task-started', task_started_data, room=sid)
    
    try:
        agent_promises = [
            simulate_agent_work(agent_id, task_id, sio)
            for agent_id in task['agents']
        ]
        
        logger.info(f"Starting {len(agent_promises)} agents in parallel for task {task_id}")
        results = await asyncio.gather(*agent_promises)
        aggregated_result = {
            'taskId': task_id,
            'request': task['request'],
            'agents': [{'id': agent_id, **AGENT_TYPES[agent_id]} for agent_id in task['agents']],
            'results': {
                task['agents'][i]: results[i] for i in range(len(task['agents']))
            },
            'completedAt': datetime.now().isoformat()
        }
        
        task['status'] = 'completed'
        task['result'] = aggregated_result
        
        logger.info(f"Task {task_id} completed successfully with {len(results)} results")
        await sio.emit('task-completed', aggregated_result, room=sid)
        
    except Exception as error:
        logger.error(f"Error executing task {task_id}: {str(error)}")
        task['status'] = 'error'
        await sio.emit('error', {'message': str(error)}, room=sid)

if __name__ == "__main__":
    import uvicorn
    
    logger.info("Starting Multi-Agent Task Solver backend...")
    logger.info(f"Server will run on {SERVER_HOST}:{SERVER_PORT}")
    
    uvicorn.run(
        socket_app,
        host=SERVER_HOST,
        port=SERVER_PORT,
        log_level="info"
    )
