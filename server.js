const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Proxy for generateContent (Gemini or OpenAI)
app.post('/api/generate', async (req, res) => {
    const { contents, systemInstruction, generationConfig, model, apiKey, apiVersion, provider } = req.body;
    
    if (!apiKey) {
        return res.status(400).json({ error: { message: "API key is required" } });
    }
    
    if (provider === 'openai') {
        // OpenAI Format Mapping
        const messages = [];
        
        if (systemInstruction) {
            // Check if systemInstruction is string or object
            const sysText = typeof systemInstruction === 'object' 
                ? (systemInstruction.parts?.[0]?.text || '') 
                : systemInstruction;
            
            if (sysText) {
                messages.push({
                    role: "system",
                    content: sysText
                });
            }
        }
        
        contents.forEach(msg => {
            const role = msg.role === 'model' ? 'assistant' : 'user';
            const content = msg.parts.map(p => p.text).join('\n');
            messages.push({ role, content });
        });
        
        const url = 'https://api.openai.com/v1/chat/completions';
        
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: model || 'gpt-4o-mini',
                    messages: messages,
                    temperature: generationConfig?.temperature ?? 0.2
                })
            });
            
            const data = await response.json();
            
            if (!response.ok) {
                return res.status(response.status).json(data);
            }
            
            // Standardize output to match Gemini format for frontend compatibility
            res.json({
                candidates: [
                    {
                        content: {
                            parts: [
                                { text: data.choices[0].message.content }
                            ]
                        }
                    }
                ]
            });
        } catch (error) {
            console.error("Error in proxy generateContent (OpenAI):", error);
            res.status(500).json({ error: { message: error.message } });
        }
    } else {
        // Google Gemini Format (Default)
        const version = apiVersion || 'v1beta';
        const url = `https://generativelanguage.googleapis.com/${version}/models/${model}:generateContent?key=${apiKey}`;
        
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ contents, systemInstruction, generationConfig })
            });
            
            const data = await response.json();
            
            if (!response.ok) {
                return res.status(response.status).json(data);
            }
            
            res.json(data);
        } catch (error) {
            console.error("Error in proxy generateContent (Gemini):", error);
            res.status(500).json({ error: { message: error.message } });
        }
    }
});

// Proxy for ListModels
app.get('/api/models', async (req, res) => {
    const apiKey = req.query.key;
    const version = req.query.version || 'v1beta';
    
    if (!apiKey) {
        return res.status(400).json({ error: { message: "API key is required" } });
    }
    
    const url = `https://generativelanguage.googleapis.com/${version}/models?key=${apiKey}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (!response.ok) {
            return res.status(response.status).json(data);
        }
        
        res.json(data);
    } catch (error) {
        console.error("Error in proxy ListModels:", error);
        res.status(500).json({ error: { message: error.message } });
    }
});

// Wildcard route removed to avoid path-to-regexp version compatibility issues. Static files are handled by express.static.

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
