export default function handler(req, res) {
    const user = req.query.user || "Jemand";
    const target = req.query.target;
    const subject = (target && target !== "" && target !== "${1}") ? target.replace('@', '') : user;
    
    // Festes Ergebnis für heute (Gedächtnis-Logik)
    const date = new Date().toISOString().slice(0, 10);
    const seed = subject.toLowerCase() + date + "rate-v10"; 
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
        hash = seed.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    const rawScore = Math.abs(hash % 91) + 10;
    const score = (rawScore / 10).toFixed(1).replace('.', ','); 
    
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.status(200).send(`${subject} bekommt brüderlich eine ${score}. Gänsegans.`);
}
