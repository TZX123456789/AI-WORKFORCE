// AI WORKFORCE - CONFIGURAZIONE DEI 50 RUOLI

(() => {

const createGroup = (division, group, tasks, prefix, start) =>
tasks.map((role, i) => ({
id: `${prefix}-${String(start+i).padStart(2,"0")}`,
division,
group,
role,
status: "INATTIVO",
canSpend: false,
canPurchase: false,
canPublish: false
}));

const affiliate = [
["Tecnologia", [
"Ricerca prodotti tecnologici",
"Analisi caratteristiche",
"Verifica prezzi e commissioni",
"Ricerca recensioni attendibili",
"Creazione contenuti"
]],
["Casa", [
"Ricerca prodotti per la casa",
"Analisi tendenze",
"Confronto prodotti",
"Creazione guide"
]],
["Fitness", [
"Ricerca prodotti fitness",
"Verifica caratteristiche e sicurezza",
"Confronto prodotti",
"Creazione contenuti"
]],
["Animali", [
"Ricerca prodotti per animali",
"Verifica caratteristiche",
"Confronto prodotti",
"Creazione contenuti"
]],
["Bellezza", [
"Ricerca prodotti beauty",
"Verifica ingredienti e dichiarazioni",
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
"Ricerca accessori interessanti",
"Analisi tendenze",
"Verifica prezzi e commissioni",
"Ottimizzazione SEO",
"Analisi risultati"
]]
];

const digital = [
["Ebook e guide", [
"Ricerca argomenti",
"Creazione scalette",
"Scrittura contenuti",
"Controllo qualità"
]],
["Template", [
"Creazione template Excel",
"Creazione template Notion",
"Creazione planner",
"Verifica funzionalità"
]],
["Grafica digitale", [
"Ricerca idee grafiche",
"Creazione concept",
"Preparazione prodotti",
"Controllo qualità"
]],
["Risorse aziendali", [
"Creazione documenti",
"Creazione modelli aziendali",
"Creazione pacchetti social",
"Verifica prodotti"
]],
["Ricerca e vendite", [
"Analisi mercato",
"Analisi prezzi",
"Preparazione schede vendita",
"Ottimizzazione SEO"
]]
];

let agents = [];
let n = 1;

affiliate.forEach(([group, tasks]) => {
agents.push(...createGroup(
"AFFILIATE_MARKETING",
group,
tasks,
"AFF",
n
));
n += tasks.length;
});

n = 1;

digital.forEach(([group, tasks]) => {
agents.push(...createGroup(
"DIGITAL_PRODUCTS",
group,
tasks,
"DIG",
n
));
n += tasks.length;
});

window.AI_WORKFORCE_ROLES = {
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
agents
};

console.log("AI WORKFORCE:", agents.length, "ruoli configurati");

})();
