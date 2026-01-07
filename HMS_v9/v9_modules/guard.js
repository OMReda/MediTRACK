import { db } from '../js/data.js';

export class Guard {
    constructor() {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.unlocked = false;

        // Global Audio Unlock
        const unlock = () => {
            if (this.ctx.state === 'suspended') this.ctx.resume();
            this.unlocked = true;
        };
        document.addEventListener('click', unlock, { once: true, capture: true });
        document.addEventListener('keydown', unlock, { once: true, capture: true });

        this.apply();
        console.log('🛡️ Security Layer Applied');
    }

    play(type) {
        if (!this.unlocked && this.ctx.state === 'suspended') return;
        const t = this.ctx.currentTime;
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.connect(g);
        g.connect(this.ctx.destination);

        if (type === 'success') {
            o.frequency.setValueAtTime(600, t);
            o.frequency.exponentialRampToValueAtTime(1000, t + 0.2);
            g.gain.setValueAtTime(0.1, t);
            g.gain.linearRampToValueAtTime(0, t + 0.2);
            o.start(); o.stop(t + 0.2);
        } else {
            o.type = 'sawtooth';
            o.frequency.setValueAtTime(150, t);
            g.gain.setValueAtTime(0.2, t);
            g.gain.linearRampToValueAtTime(0, t + 0.3);
            o.start(); o.stop(t + 0.3);
        }
    }

    isAdmin() {
        try { return JSON.parse(localStorage.getItem('hms_current_user')).role === 'admin'; }
        catch { return false; }
    }

    apply() {
        // Model Level Protection
        ['doctors', 'services', 'users'].forEach(model => {
            const repo = db[model];
            if (!repo) return;

            ['add', 'update', 'delete'].forEach(op => {
                if (repo[op]) {
                    const original = repo[op].bind(repo);
                    repo[op] = (...args) => {
                        if (!this.isAdmin()) {
                            this.play('error');
                            alert('⛔ Access Denied: Admin Rights Required.');
                            throw new Error('Blocked');
                        }
                        try {
                            const res = original(...args);
                            this.play('success');
                            return res;
                        } catch (e) {
                            this.play('error');
                            throw e;
                        }
                    };
                }
            });
        });

        // Audio Hooks for Patients/Appointments (Public)
        ['patients', 'appointments'].forEach(model => {
            const repo = db[model];
            if (!repo) return;
            ['add', 'update', 'delete'].forEach(op => {
                if (repo[op]) {
                    const original = repo[op].bind(repo);
                    repo[op] = (...args) => {
                        try {
                            const res = original(...args);
                            this.play('success');
                            return res;
                        } catch (e) {
                            this.play('error');
                            throw e;
                        }
                    };
                }
            });
        });
    }
}
