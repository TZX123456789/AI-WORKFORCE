// AI WORKFORCE - SISTEMA CENTRALE

(() => {

const groups = [
{
name: "Ricerca mercato",
tasks: [
"Ricerca tendenze",
"Analisi concorrenti",
"Ricerca parole chiave",
"Analisi nicchie",
"Studio pubblico",
"Analisi stagionalità",
"Ricerca opportunità",
"Confronto prezzi",
"Verifica fonti",
"Report mercato"
]
},
{
name: "Ricerca prodotti",
tasks: [
"Ricerca prodotti",
"Analisi margini",
"Analisi fornitori",
"Controllo spedizioni",
"Analisi resi",
"Confronto prodotti",
"Analisi qualità",
"Ricerca alternative",
"Controllo rischi",
"Selezione prodotti"
]
},
{
name: "Contenuti",
tasks: [
"Creazione titoli",
"Descrizioni prodotti",
"Articoli",
"Contenuti social",
"Email marketing",
"FAQ",
"SEO",
"Idee grafiche",
"Controllo contenuti",
"Calendario editoriale"
]
},
{
name: "Operazioni",
tasks: [
"Controllo ordini",
"Monitoraggio scorte",
"Assistenza clienti",
"Gestione resi",
"Controllo consegne",
"Contatto fornitori",
"Gestione problemi",
"Report giornalieri",
"Controllo dati",
"Coordinamento"
]
},
{
name: "Finanza e sicurezza",
tasks: [
"Controllo ricavi",
"Verifica commissioni",
"Controllo commissioni e tariffe",
"Monitoraggio costi",
"Calcolo margini",
"Controllo rimborsi",
"Controllo privacy",
"Verifica regolamenti",
"Controllo dichiarazioni",
"Controllo budget"
]
}
];

const agents = groups.flatMap((group, index) =>
group.tasks.map((task, i) => ({
id: `AI-${String(index * 10 + i + 1).padStart(2, "0")}`,
group: group.name,
task,
status: "INATTIVO",
earnings: 0
}))
);

const workforce = {
agents,

budget: {
confirmedEarnings: 0,
approvedExpenses: 0
},

checkExpense(amount, manualApproval = false) {
const available =
this.budget.confirmedEarnings -
this.budget.approvedExpenses;

if (!manualApproval) return false;
if (amount <= 0) return false;
if (amount > available) return false;

return true;
}
};

window.AI_WORKFORCE = workforce;

console.log("AI WORKFORCE inizializzato:", agents.length);

})();
