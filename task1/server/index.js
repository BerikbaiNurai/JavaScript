const http = require('http');

const fetchUserData = async () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: 101,
                username: 'AlmaStudent2026',
                theme: 'dark',
                status: 'online',
                lastSeen: new Date().toISOString()
            });
        }, 500);
    });
};

function getClientCode() {
    return `
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Ready. Starting Hydration Process...');
    
    var initialState = window.__INITIAL_STATE__ || {};
    console.log('Hydrating with state:', initialState);
    
    var profileNode = document.getElementById('user-profile');
    var connectBtn = document.getElementById('connect-btn');
    var displayNameSpan = document.getElementById('display-name');
    var userIdSpan = document.getElementById('user-id');
    var statusBadge = document.getElementById('status-badge');
    var statusText = document.getElementById('status-text');
    var themeRadios = document.querySelectorAll('input[name="theme"]');
    
    if (connectBtn) {
        var isConnected = initialState.status === 'online';
        
        function updateButtonState() {
            if (isConnected) {
                connectBtn.textContent = 'Disconnect';
                if (statusBadge) statusBadge.className = 'status-badge status-online';
                if (statusText) statusText.textContent = 'Online';
            } else {
                connectBtn.textContent = 'Connect';
                if (statusBadge) statusBadge.className = 'status-badge status-offline';
                if (statusText) statusText.textContent = 'Offline';
            }
        }
        
        connectBtn.addEventListener('click', function() {
            isConnected = !isConnected;
            updateButtonState();
        });
        
        updateButtonState();
        connectBtn.disabled = false;
    }
    
    if (themeRadios.length) {
        for (var i = 0; i < themeRadios.length; i++) {
            themeRadios[i].addEventListener('change', function(e) {
                if (e.target.checked) {
                    var body = document.getElementById('app-body');
                    if (e.target.value === 'dark') {
                        body.classList.add('dark-mode');
                    } else {
                        body.classList.remove('dark-mode');
                    }
                }
            });
        }
    }
    
    if (profileNode) {
        profileNode.classList.remove('loading');
    }
    
    console.log('Hydration complete');
});
`;
}

function generateHTML(userData) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SSR Hydration Lab</title>
    <style>
        body {
            font-family: system-ui, sans-serif;
            padding: 2rem;
            background: #f5f5f5;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
        }
        .dashboard-card {
            background: white;
            border-radius: 8px;
            padding: 2rem;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        h1 {
            color: #333;
            margin-bottom: 0.5rem;
        }
        .subtitle {
            color: #666;
            margin-bottom: 2rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid #eee;
        }
        .hydration-target {
            border: 2px dashed #0066cc;
            padding: 1rem;
            transition: all 0.3s ease;
        }
        .hydration-target.hydrated {
            border-color: #48bb78;
            background: #f0fff4;
        }
        .loading {
            opacity: 0.6;
            position: relative;
        }
        .loading::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(90deg, transparent, rgba(0,0,0,0.05), transparent);
            animation: shimmer 1.5s infinite;
        }
        @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
        }
        .user-info {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        .avatar {
            width: 50px;
            height: 50px;
            background: #0066cc;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 20px;
            font-weight: bold;
        }
        .details h2 {
            color: #333;
            margin-bottom: 0.25rem;
        }
        .details p {
            color: #666;
        }
        .status-badge {
            display: inline-block;
            padding: 0.25rem 0.75rem;
            border-radius: 4px;
            font-size: 0.875rem;
            font-weight: 500;
            margin: 0.5rem 0;
        }
        .status-online {
            background: #c6f6d5;
            color: #22543d;
        }
        .status-offline {
            background: #fed7d7;
            color: #742a2a;
        }
        .theme-selector {
            margin: 1rem 0;
            padding: 1rem;
            background: #f7f7f7;
            border-radius: 4px;
        }
        .theme-selector label {
            margin-right: 1rem;
            cursor: pointer;
        }
        button {
            background: #0066cc;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 4px;
            font-size: 1rem;
            cursor: pointer;
            margin-top: 1rem;
        }
        button:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }
        .stats {
            margin-top: 1.5rem;
            padding-top: 1rem;
            border-top: 1px solid #eee;
            font-size: 0.75rem;
            color: #999;
        }
        .badge {
            display: inline-block;
            background: #0066cc;
            color: white;
            font-size: 0.7rem;
            padding: 0.2rem 0.5rem;
            border-radius: 4px;
            margin-left: 0.5rem;
        }
        .dark-mode {
            background: #1a1a2e;
        }
        .dark-mode .dashboard-card {
            background: #16213e;
            color: #eee;
        }
        .dark-mode h1, .dark-mode .details h2 {
            color: #eee;
        }
        .dark-mode .subtitle, .dark-mode .details p {
            color: #aaa;
        }
        .dark-mode .theme-selector {
            background: #0f3460;
        }
    </style>
</head>
<body id="app-body">
    <div class="container">
        <div class="dashboard-card">
            <h1>Dashboard</h1>
            <p class="subtitle">SSR Hydration Demo <span class="badge">Server Rendered</span></p>
            
            <div id="user-profile" class="hydration-target loading" data-hydrate="true">
                <div class="user-info">
                    <div class="avatar">U</div>
                    <div class="details">
                        <h2>Welcome, <span id="display-name">${userData.username}</span></h2>
                        <p>User ID: <span id="user-id">${userData.id}</span></p>
                    </div>
                </div>
                <div>
                    Status: <span id="status-badge" class="status-badge status-offline">
                        <span id="status-text">Offline</span>
                    </span>
                </div>
                <div class="theme-selector">
                    <strong>Theme:</strong>
                    <label>
                        <input type="radio" name="theme" value="light" ${userData.theme === 'light' ? 'checked' : ''}> Light
                    </label>
                    <label>
                        <input type="radio" name="theme" value="dark" ${userData.theme === 'dark' ? 'checked' : ''}> Dark
                    </label>
                </div>
                <button id="connect-btn" disabled>Connecting...</button>
                <div class="stats">
                    <small>Server rendered at: ${new Date().toLocaleTimeString()}</small><br>
                    <small>Last seen: <span id="last-seen">${userData.lastSeen}</span></small>
                </div>
            </div>
        </div>
    </div>
    
    <script>
        window.__INITIAL_STATE__ = ${JSON.stringify(userData)};
        window.__HYDRATION_TIME__ = Date.now();
        console.log('[SSR] Initial state injected:', window.__INITIAL_STATE__);
    </script>
    
    <script src="/client.js"></script>
</body>
</html>`;
}

const server = http.createServer(async (req, res) => {
    console.log(`[Server] ${req.method} ${req.url}`);
    
    if (req.url === '/') {
        const userData = await fetchUserData();
        const html = generateHTML(userData);
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
    } 
    else if (req.url === '/client.js') {
        res.writeHead(200, { 'Content-Type': 'application/javascript' });
        res.end(getClientCode());
    } 
    else {
        res.writeHead(404);
        res.end('Not Found');
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log('SSR Server running on http://localhost:' + PORT);
});