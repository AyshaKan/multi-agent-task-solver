
SERVER_HOST = "0.0.0.0"
SERVER_PORT = 3001
CORS_ORIGINS = ["http://localhost:3000"]

AGENT_TYPES = {
    'data-analyst': {
        'name': 'Data Analyst',
        'description': 'Analyzes data and creates insights',
        'color': '#3B82F6',
        'icon': '📊'
    },
    'chart-creator': {
        'name': 'Chart Creator',
        'description': 'Creates visual charts and graphs',
        'color': '#10B981',
        'icon': '📈'
    },
    'report-writer': {
        'name': 'Report Writer',
        'description': 'Writes comprehensive reports',
        'color': '#8B5CF6',
        'icon': '📝'
    },
    'research-agent': {
        'name': 'Research Agent',
        'description': 'Conducts research and gathers information',
        'color': '#F59E0B',
        'icon': '🔍'
    },
    'summary-agent': {
        'name': 'Summary Agent',
        'description': 'Creates summaries and key insights',
        'color': '#EF4444',
        'icon': '📋'
    },
    'task-manager': {
        'name': 'Task Manager',
        'description': 'Coordinates and manages task execution',
        'color': '#EF4444',
        'icon': '📋'
    }
}

PLANNING_KEYWORDS = {
    'financial': ['data-analyst', 'chart-creator', 'report-writer'],
    'quarter': ['data-analyst', 'chart-creator', 'report-writer'],
    'revenue': ['data-analyst', 'chart-creator', 'report-writer'],
    'research': ['research-agent'],
    'information': ['research-agent'],
    'data': ['research-agent'],
    'summary': ['summary-agent'],
    'summarize': ['summary-agent'],
    'overview': ['summary-agent'],
    'chart': ['chart-creator'],
    'graph': ['chart-creator'],
    'visual': ['chart-creator'],
    'report': ['report-writer'],
    'document': ['report-writer'],
    'analysis': ['report-writer']
}

DEFAULT_AGENTS = ['research-agent', 'summary-agent']

AGENT_WORK_STEPS = [
    {'status': 'initializing', 'message_template': '{agent_name} is initializing...', 'progress': 10},
    {'status': 'working', 'message_template': '{agent_name} is processing data...', 'progress': 30},
    {'status': 'working', 'message_template': '{agent_name} is analyzing information...', 'progress': 60},
    {'status': 'working', 'message_template': '{agent_name} is finalizing results...', 'progress': 90},
    {'status': 'completed', 'message_template': '{agent_name} has completed the task', 'progress': 100}
]

WORK_STEP_DELAY = 2

RESULT_TEMPLATES = {
    'data-analyst': {
        'title': 'Data Analysis Report',
        'content_template': """## Data Analysis Results

**Agent**: {agent_name}
**Analysis Date**: {timestamp}

- Revenue growth: +15.3% quarter-over-quarter
- Customer acquisition: 2,340 new customers
- Market share: 12.4% (up from 10.8%)
- Cost optimization: $45,000 in savings identified

1. Increase marketing budget by 20% for Q4
2. Focus on premium customer segment
3. Implement automated reporting system
4. Expand to new geographic markets

- CRM system
- Financial reports
- Market research data
- Customer feedback surveys"""
    },
    
    'chart-creator': {
        'title': 'Visual Analytics Dashboard',
        'content_template': """## Chart and Visualization Report

**Agent**: {agent_name}
**Generated**: {timestamp}

1. **Revenue Trend Chart**: Line chart showing quarterly revenue growth
2. **Customer Segmentation Pie Chart**: Distribution of customer types
3. **Performance Metrics Bar Chart**: Key performance indicators
4. **Geographic Heat Map**: Sales performance by region

- Format: Interactive HTML/JavaScript charts
- Data points: 1,247 data points processed
- Color scheme: Corporate blue and green palette
- Responsive design: Mobile and desktop optimized

- PNG (high resolution)
- PDF (print ready)
- SVG (scalable vector)
- Interactive HTML dashboard

- Chart library: Chart.js v3.9.1
- Data processing: Python pandas
- Rendering: Server-side generation
- Caching: Redis for performance optimization"""
    },
    
    'report-writer': {
        'title': 'Comprehensive Business Report',
        'content_template': """## Executive Summary Report

**Agent**: {agent_name}
**Report Date**: {timestamp}

This comprehensive report analyzes the current business performance and provides strategic recommendations for future growth. The analysis covers financial metrics, market positioning, and operational efficiency.

- **Revenue**: $2.4M (15.3% increase)
- **Profit Margin**: 23.7% (2.1% improvement)
- **Customer Satisfaction**: 4.6/5.0 (0.3 point increase)
- **Market Share**: 12.4% (1.6% growth)

1. **Market Expansion**: Enter 3 new geographic markets
2. **Product Development**: Launch 2 new product lines
3. **Technology Investment**: Upgrade IT infrastructure
4. **Talent Acquisition**: Hire 15 new team members

- **Low Risk**: Market expansion in established regions
- **Medium Risk**: New product development timeline
- **High Risk**: Economic downturn impact on sales

1. Approve budget for Q4 initiatives
2. Form cross-functional teams
3. Establish success metrics
4. Schedule monthly review meetings"""
    },
    
    'research-agent': {
        'title': 'Market Research Analysis',
        'content_template': """## Research Findings Report

**Agent**: {agent_name}
**Research Date**: {timestamp}

- **Primary Research**: 500 customer surveys
- **Secondary Research**: Industry reports and competitor analysis
- **Data Sources**: 15+ authoritative sources
- **Time Period**: Last 6 months

1. **Digital Transformation**: 78% of companies accelerating digital initiatives
2. **Sustainability Focus**: 65% increase in eco-friendly product demand
3. **Remote Work**: 45% permanent shift to hybrid work models
4. **AI Adoption**: 32% of businesses implementing AI solutions

- **Market Leaders**: 3 major players control 60% of market
- **Emerging Competitors**: 12 new entrants in last 2 years
- **Price Competition**: 15% average price reduction across industry
- **Innovation Rate**: 23% increase in new product launches

- **Pain Points**: Integration complexity (34%), Cost concerns (28%), Training needs (22%)
- **Preferences**: Cloud-based solutions (67%), Mobile access (54%), Real-time analytics (48%)
- **Satisfaction**: Overall 4.2/5.0 rating across all touchpoints

### Recommendations
1. Focus on integration simplicity
2. Develop mobile-first solutions
3. Invest in customer education programs
4. Create competitive pricing strategy"""
    },
    
    'summary-agent': {
        'title': 'Executive Summary',
        'content_template': """## Key Insights Summary

**Agent**: {agent_name}
**Summary Date**: {timestamp}

1. **Revenue Growth**: Strong 15.3% quarter-over-quarter growth
2. **Market Opportunity**: $2.1B addressable market expansion
3. **Customer Satisfaction**: Improved to 4.6/5.0 rating
4. **Operational Efficiency**: 23% cost reduction achieved
5. **Technology Readiness**: 78% digital transformation completion

- **Leadership**: Strong executive team alignment
- **Innovation**: Continuous product development pipeline
- **Customer Focus**: Proactive customer success initiatives
- **Market Position**: Competitive advantage in key segments
- **Financial Health**: Strong cash flow and profitability

1. **Week 1**: Approve Q4 budget allocation
2. **Week 2**: Launch customer feedback program
3. **Week 3**: Begin market expansion planning
4. **Week 4**: Implement cost optimization measures

- **Year 1**: 25% revenue growth target
- **Year 2**: Market leadership in 2 new segments
- **Year 3**: International expansion to 5 countries
- **Year 5**: $100M annual revenue milestone

- Diversified revenue streams reduce market risk
- Strong customer relationships provide stability
- Technology investments ensure competitive advantage
- Financial reserves support growth initiatives"""
    },
    
    'task-manager': {
        'title': 'Task Coordination Report',
        'content_template': """## Task Management Summary

**Agent**: {agent_name}
**Coordination Date**: {timestamp}

- **Total Tasks**: 5 agents coordinated
- **Completion Rate**: 100% on time delivery
- **Quality Score**: 4.8/5.0 average rating
- **Resource Utilization**: 95% efficiency

1. **Planning Phase**: Task breakdown and agent assignment
2. **Execution Phase**: Progress monitoring and quality control
3. **Integration Phase**: Result aggregation and validation
4. **Delivery Phase**: Final report compilation and presentation

- **Response Time**: 2.3 seconds average
- **Accuracy Rate**: 98.7% data accuracy
- **Customer Satisfaction**: 4.9/5.0 rating
- **Process Efficiency**: 23% improvement over baseline

- Cross-functional collaboration enhances outcomes
- Real-time communication improves coordination
- Automated workflows reduce manual errors
- Continuous monitoring ensures quality delivery

1. Implement advanced AI coordination
2. Expand agent capabilities
3. Enhance real-time monitoring
4. Develop predictive analytics"""
    }
}

ERROR_MESSAGES = {
    'TASK_NOT_FOUND': 'Task not found',
    'FAILED_TO_CREATE_TASK': 'Failed to create task',
    'AGENT_WORK_FAILED': 'Agent work simulation failed',
    'INVALID_REQUEST': 'Invalid request format',
    'SERVER_ERROR': 'Internal server error'
}

LOG_FORMAT = '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
LOG_LEVEL = 'INFO'
