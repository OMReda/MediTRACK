const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

:host {
    position: fixed;
    z-index: 2147483647;
    font-family: 'Outfit', sans-serif;
    bottom: 20px;
    right: 20px;
    --primary: #57cc99;
    --primary-dark: #38a375;
    
    /* Auto Dynamic Theme */
    --text: #1f2937;
    --bg: #ffffff;
    --bg-body: #f3f4f6;
    --border: #e5e7eb;
    --msg-bot-bg: #ffffff;
    --msg-bot-text: #1f2937;
}

:host(.dark) {
    --text: #f9fafb;
    --bg: #1f2937;
    --bg-body: #111827;
    --border: #374151;
    --msg-bot-bg: #374151;
    --msg-bot-text: #f9fafb;
}

:host(.rtl) {
    right: auto;
    left: 20px;
}

@media (max-width: 480px) {
    :host { bottom: 10px; right: 10px; }
    :host(.rtl) { left: 10px; }
    .window { width: 90vw !important; height: 70vh !important; bottom: 80px !important; }
}

.fab {
    width: 60px;
    height: 60px;
    background: var(--primary);
    border-radius: 50%;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: transform 0.2s, background 0.2s;
}
.fab:hover { transform: scale(1.1); background: var(--primary-dark); }
.fab svg { width: 32px; height: 32px; fill: white; }

.window {
    position: absolute;
    bottom: 80px;
    right: 0;
    width: 340px;
    height: 500px;
    background: var(--bg);
    border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.25);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    transform: scale(0);
    transform-origin: bottom right;
    transition: transform 0.3s cubic-bezier(0.19, 1, 0.22, 1);
    border: 1px solid var(--border);
}
:host(.rtl) .window {
    right: auto;
    left: 0;
    transform-origin: bottom left;
}
.window.open { transform: scale(1); }

.header {
    background: var(--primary);
    padding: 16px;
    color: white;
    font-weight: 600;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 1.1rem;
}

.actions { display: flex; gap: 12px; align-items: center; }
.icon-btn { cursor: pointer; opacity: 0.9; font-size: 1.2rem; transition: opacity 0.2s; }
.icon-btn:hover { opacity: 1; transform: scale(1.1); }

.body {
    flex: 1;
    padding: 16px;
    overflow-y: auto;
    background: var(--bg-body);
    scroll-behavior: smooth;
    color: var(--text);
}

.footer {
    padding: 12px;
    background: var(--bg);
    border-top: 1px solid var(--border);
    display: flex;
    gap: 10px;
}

input {
    flex: 1;
    padding: 12px;
    border: 1px solid var(--border);
    background: var(--bg-body);
    color: var(--text);
    border-radius: 8px;
    outline: none;
    font-family: inherit;
    font-size: 0.95rem;
}
input:focus { border-color: var(--primary); }

button {
    background: var(--primary);
    color: white;
    border: none;
    padding: 0 20px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
}

.msg {
    margin-bottom: 12px;
    padding: 12px 16px;
    border-radius: 12px;
    max-width: 85%;
    line-height: 1.5;
    font-size: 0.95rem;
    animation: fadeIn 0.3s ease;
}

.bot { 
    background: var(--msg-bot-bg); 
    border: 1px solid var(--border); 
    color: var(--msg-bot-text); 
    align-self: flex-start; 
}
.user { 
    background: var(--primary); 
    color: white; 
    align-self: flex-end; 
    margin-left: auto; 
}
`;

export class V8Assistant extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.muted = false;
        this.visible = true;
    }

    connectedCallback() {
        if (localStorage.getItem('ai_disabled') === 'true') {
            this.style.display = 'none';
            return;
        }

        this.render();
        this.checkState();
        const obs = new MutationObserver(() => this.checkState());
        obs.observe(document.documentElement, { attributes: true });
        obs.observe(document.body, { attributes: true });
    }

    checkState() {
        // RTL
        const rtl = document.documentElement.getAttribute('dir') === 'rtl' || document.body.classList.contains('rtl');
        if (rtl) this.classList.add('rtl'); else this.classList.remove('rtl');

        // Dark Mode
        const dark = document.documentElement.getAttribute('data-theme') === 'dark' || document.body.getAttribute('data-theme') === 'dark';
        if (dark) this.classList.add('dark'); else this.classList.remove('dark');
    }

    render() {
        this.shadowRoot.innerHTML = `
        <style>${CSS}</style>
        <div class="window" id="win">
            <div class="header">
                <div style="display:flex;align-items:center;gap:8px">
                    <span>🤖 Assistance</span>
                </div>
                <div class="actions">
                    <span id="mute" class="icon-btn" title="Toggle Sound">🔊</span>
                    <span id="close" class="icon-btn" title="Close & Disable">✕</span>
                </div>
            </div>
            <div class="body" id="log">
                <div class="msg bot">Hello! I am your MediTRACK Assistant. How can I help you today?</div>
            </div>
            <div class="footer">
                <input type="text" id="inp" placeholder="Type a message...">
                <button id="send">➤</button>
            </div>
        </div>
        <div class="fab" id="fab" title="Open Assistant">
            <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
        </div>
        `;

        const win = this.shadowRoot.getElementById('win');
        const fab = this.shadowRoot.getElementById('fab');

        fab.onclick = () => {
            win.classList.toggle('open');
            if (win.classList.contains('open')) this.playSound('open');
        };

        const muteBtn = this.shadowRoot.getElementById('mute');
        muteBtn.onclick = () => {
            this.muted = !this.muted;
            muteBtn.innerText = this.muted ? '🔇' : '🔊';
        };

        const closeBtn = this.shadowRoot.getElementById('close');
        closeBtn.onclick = () => {
            if (confirm('Disable Assistant for this session?')) {
                this.style.display = 'none';
            } else {
                win.classList.remove('open');
            }
        };

        const send = () => {
            const inp = this.shadowRoot.getElementById('inp');
            const txt = inp.value.trim();
            if (!txt) return;
            this.addMsg(txt, 'user');
            inp.value = '';
            setTimeout(() => this.reply(txt), 600);
        };

        this.shadowRoot.getElementById('send').onclick = send;
        this.shadowRoot.getElementById('inp').onkeypress = e => e.key === 'Enter' && send();
    }

    addMsg(txt, type) {
        const div = document.createElement('div');
        div.className = `msg ${type}`;
        div.innerText = txt;
        const log = this.shadowRoot.getElementById('log');
        log.appendChild(div);
        log.scrollTop = log.scrollHeight;
    }

    reply(txt) {
        this.playSound('msg');
        let ans = "I can help you manage Patients, Doctors, and Appointments.";
        const low = txt.toLowerCase();

        if (low.includes('hello') || low.includes('hi')) ans = "Hello! Ready to assist.";
        else if (low.includes('role')) {
            try {
                const u = JSON.parse(localStorage.getItem('hms_current_user'));
                ans = `You are currently logged in as: ${u.role === 'admin' ? 'Administrator' : 'Standard User'}.`;
            } catch { ans = "You are not logged in."; }
        }
        else if (low.includes('patient')) ans = "To manage patients, verify you have the correct permissions. Admins can Add/Edit/Delete records.";
        else if (low.includes('doctor')) ans = "Doctor management is restricted to Administrators.";
        else if (low.includes('offline')) ans = "You can disable this assistant by clicking the 'X' icon in the header.";

        this.addMsg(ans, 'bot');
    }

    playSound(type) {
        if (this.muted || this.ctx.state === 'closed') return;
        this.ctx.resume().then(() => {
            const t = this.ctx.currentTime;
            const o = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            o.connect(g);
            g.connect(this.ctx.destination);

            if (type === 'open') {
                o.frequency.setValueAtTime(400, t);
                o.frequency.exponentialRampToValueAtTime(600, t + 0.1);
                g.gain.setValueAtTime(0.05, t);
                g.gain.linearRampToValueAtTime(0, t + 0.1);
                o.start(); o.stop(t + 0.1);
            } else {
                o.frequency.setValueAtTime(800, t);
                g.gain.setValueAtTime(0.05, t);
                g.gain.linearRampToValueAtTime(0, t + 0.1);
                o.start(); o.stop(t + 0.1);
            }
        });
    }
}
customElements.define('v8-assist', V8Assistant);
