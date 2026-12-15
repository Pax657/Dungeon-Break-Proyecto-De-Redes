export function createTimeController() {

    function getTime(req, res) {
        const time = new Date().toISOString();
        res.json({ time });
    }

    return { getTime };
}