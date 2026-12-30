// =====================================
// AI WORKFORCE - 50 AGENTI
// =====================================

(() => {

const divisions = [

{
name: "AFFILIATE MARKETING",
prefix: "AFF",
groups: [
["Tecnologia", [
"Ricerca prodotti tecnologici",
"Analisi caratteristiche",
"Verifica commissioni",
"Analisi recensioni",
"Creazione contenuti"
]],
["Casa", [
"Ricerca prodotti casa",
"Analisi tendenze",
"Confronto prodotti",
"Creazione guide"
]],
["Fitness", [
"Ricerca prodotti fitness",
"Verifica sicurezza",
"Confronto prodotti",
"Creazione contenuti"
]],
["Animali", [
"Ricerca prodotti animali",
"Analisi caratteristiche",
"Confronto prodotti",
"Creazione contenuti"
]],
["Bellezza", [
"Ricerca prodotti beauty",
"Analisi ingredienti",
"Confronto prodotti",
"Creazione contenuti"
]],
["Gaming", [
"Ricerca accessori gaming",
"Verifica compatibilità",
"Confronto prodotti",
"Creazione contenuti"
]],
["Accessori", [
"Ricerca accessori",
"Analisi tendenze",
"Verifica commissioni",
"Ottimizzazione SEO",
"Analisi risultati"
]]
]
},

{
name: "PRODOTTI DIGITALI",
prefix: "DIG",
groups: [
["Ebook e guide", [
"Ricerca argomenti",
"Creazione scalette",
"Scrittura ebook",
"Controllo qualità"
]],
["Template", [
"Creazione Excel",
"Creazione Notion",
"Creazione planner",
"Verifica funzionalità"
]],
["Grafica digitale", [
"Ricerca idee",
"Creazione concept",
"Preparazione grafiche",
"Controllo qualità"
]],
["Risorse aziendali", [
"Creazione documenti",
"Modelli aziendali",
"Pacchetti social",
"Verifica prodotti"
]],
["Ricerca e vendite", [
"Analisi mercato",
"Analisi prezzi",
"Schede vendita",
"Ottimizzazione SEO"
]]
]
}

];

const agents = [];

for (const division of divisions) {

let number = 1;

for (const [group, tasks] of division.groups) {

for (const task of tasks) {

agents.push({
id: `${division.prefix}-${String(number).padStart(2,"0")}`,
division: division.name,
group: group,
role: task,
status: "INATTIVO",
earnings: 0,
canSpend: false,
canPurchase: false,
canPublish: false
});

number++;

}
}
}

const configuration = {

name: "AI WORKFORCE",

totalAgents: agents.length,

divisions: {
affiliateMarketing: 30,
digitalProducts: 20
},

financialRules: {
initialBudget: 0,
externalFunding: false,
automaticPurchases: false,
automaticSpending: false,
requireConfirmedFunds: true,
requireApproval: true
},

agents: agents

};

if (agents.length !== 50) {
throw new Error("ERRORE: numero agenti diverso da 50");
}

window.AI_WORKFORCE_ROLES = configuration;

console.log("AI WORKFORCE configurato!");
console.log("Totale agenti:", agents.length);
console.log("Affiliate:", 30);
console.log("Prodotti digitali:", 20);

})();
