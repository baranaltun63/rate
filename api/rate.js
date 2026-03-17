export default function handler(req, res) {
    const { user, target } = req.query;
    
    // Ziel bestimmen (entweder markiert oder man selbst)
    const subject = target ? target.replace('@', '') : (user || "Jemand");
    
    // Festes Ergebnis pro Tag generieren
    const date = new Date().toISOString().slice(0, 10);
    const seed = subject.toLowerCase() + date + "rate-final-v3"; 
    
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
        hash = seed.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    // Berechnet Wert zwischen 10 (1,0) und 100 (10,0)
    const rawScore = Math.abs(hash % 91) + 10;
    const score = (rawScore / 10).toFixed(1).replace('.', ','); 
    
    // Exakte Ausgabe wie gewünscht
    res.status(200).send(`${subject} bekommt brüderlich eine ${score}. Gänsegans.`);
}
