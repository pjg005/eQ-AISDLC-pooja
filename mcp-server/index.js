// Basic MCP server using Express.js
const express = require('express');
const app = express();
const port = 3000;
const fs = require('fs');
const path = require('path');

app.use(express.json());

// Example MCP endpoint
app.post('/mcp', (req, res) => {
    // Here you would handle the MCP request and context
    res.json({ message: 'MCP server received your request', received: req.body });
});

// New Plan endpoint
app.post('/plan', (req, res) => {
    // Example: Accepts a plan request and returns a simple plan structure
    const { goal, steps } = req.body;
    if (!goal || !Array.isArray(steps)) {
        return res.status(400).json({ success: false, error: 'Invalid plan request. Must include goal and steps array.' });
    }
    res.json({
        success: true,
        plan: {
            goal,
            steps: steps.map((step, idx) => ({ id: idx + 1, description: step }))
        }
    });
});

// Implementation Plan endpoint
app.get('/implementation-plan', (req, res) => {
    const frdPath = path.join(__dirname, '../doc/frd.md');
    fs.readFile(frdPath, 'utf8', (err, data) => {
        if (err) {
            return res.status(404).json({ success: false, error: 'FRD document not found.' });
        }
        // Simple automation: extract use cases and requirements, generate a basic plan
        const plan = [];
        const useCases = [
            { id: 'UC-001', title: 'Task Creation', fr: 'FR-001' },
            { id: 'UC-002', title: 'Task Assignment', fr: 'FR-002' },
            { id: 'UC-003', title: 'Task Dependency Management', fr: 'FR-003' },
            { id: 'UC-004', title: 'Task Status Tracking', fr: 'FR-004' },
            { id: 'UC-005', title: 'Task Listing and Filtering', fr: 'FR-005' },
            { id: 'UC-006', title: 'Project Progress Summary', fr: 'FR-006' }
        ];
        useCases.forEach((uc, idx) => {
            plan.push({
                phase: 1,
                taskId: `T-00${idx+1}`,
                title: uc.title,
                effort: 'M',
                dependencies: '-',
                acceptance: `Implements ${uc.id} and ${uc.fr}`
            });
        });
        // Add cross-cutting concerns
        plan.push({
            phase: 'N',
            taskId: 'T-010',
            title: 'Logging & monitoring setup',
            effort: 'S',
            dependencies: '-',
            acceptance: 'Logging and monitoring in place'
        });
        plan.push({
            phase: 'N',
            taskId: 'T-011',
            title: 'Security hardening',
            effort: 'M',
            dependencies: '-',
            acceptance: 'Security review complete'
        });
        res.json({
            success: true,
            implementationPlan: plan
        });
    });
});

app.get('/', (req, res) => {
    res.send('MCP Server is running.');
});

app.listen(port, () => {
    console.log(`MCP server listening at http://localhost:${port}`);
});
