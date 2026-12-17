export class TimeManager {

    constructor() {
        this.serverTime = '';
    }

    async fetchServerTime() {
        try {
            const response = await fetch('/api/time');
            const data = await response.json();
            this.serverTime = data.time;
        } catch (error) {
            this.serverTime = 'servidor caido';
        }
    }
}

export const timeManager = new TimeManager();