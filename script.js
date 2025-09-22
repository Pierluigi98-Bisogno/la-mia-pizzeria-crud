// Array di pizze con dati di esempio
const pizzas = [
    {
        id: 1,
        nome: "Margherita",
        descrizione: "La classica pizza italiana con pomodoro, mozzarella di bufala e basilico fresco. Un sapore autentico che conquista sempre.",
        foto: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&h=300&fit=crop",
        prezzo: 8.50
    },
    {
        id: 2,
        nome: "Marinara",
        descrizione: "Pizza semplice e genuina con pomodoro, aglio, origano e olio extravergine d'oliva. Perfetta per chi ama i sapori tradizionali.",
        foto: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
        prezzo: 7.00
    },
    {
        id: 3,
        nome: "Quattro Stagioni",
        descrizione: "Un viaggio attraverso le stagioni con pomodoro, mozzarella, prosciutto cotto, funghi, carciofi e olive nere.",
        foto: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&h=300&fit=crop",
        prezzo: 12.00
    },
    {
        id: 4,
        nome: "Diavola",
        descrizione: "Per gli amanti del piccante! Pizza con pomodoro, mozzarella, salame piccante e peperoncino fresco.",
        foto: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop",
        prezzo: 10.50
    },
    {
        id: 5,
        nome: "Quattro Formaggi",
        descrizione: "Un paradiso per gli amanti del formaggio: mozzarella, gorgonzola, parmigiano e fontina su base bianca.",
        foto: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
        prezzo: 11.50
    },
    {
        id: 6,
        nome: "Capricciosa",
        descrizione: "Pizza ricca e saporita con pomodoro, mozzarella, prosciutto cotto, funghi, carciofi, olive e uovo.",
        foto: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
        prezzo: 13.00
    },
    {
        id: 7,
        nome: "Prosciutto e Funghi",
        descrizione: "Un grande classico della tradizione italiana con pomodoro, mozzarella, prosciutto cotto e funghi freschi.",
        foto: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop",
        prezzo: 10.00
    },
    {
        id: 8,
        nome: "Vegetariana",
        descrizione: "Pizza colorata e salutare con pomodoro, mozzarella, zucchine, melanzane, peperoni e pomodorini freschi.",
        foto: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&h=300&fit=crop",
        prezzo: 9.50
    }
];

// Funzione per creare una card pizza
function createPizzaCard(pizza) {
    return `
        <div class="pizza-card">
            <img src="${pizza.foto}" alt="${pizza.nome}" class="pizza-image" onerror="this.src='https://via.placeholder.com/400x300/f44336/ffffff?text=Pizza'">
            <div class="pizza-info">
                <h3 class="pizza-name">${pizza.nome}</h3>
                <p class="pizza-description">${pizza.descrizione}</p>
                <div class="pizza-price">${pizza.prezzo.toFixed(2)}</div>
            </div>
        </div>
    `;
}

// Funzione per renderizzare tutte le pizze
function renderPizzas() {
    const container = document.getElementById('pizzas-container');
    
    if (pizzas.length === 0) {
        container.innerHTML = `
            <div class="no-pizzas">
                <h2>🍕 Nessuna pizza disponibile</h2>
                <p>Al momento non ci sono pizze nel nostro menu. Torna presto per scoprire le nostre deliziose creazioni!</p>
            </div>
        `;
        return;
    }
    
    // Mostra un messaggio di caricamento
    container.innerHTML = '<div class="loading">Caricamento pizze... 🍕</div>';
    
    // Simula un piccolo ritardo per il caricamento
    setTimeout(() => {
        const pizzasHTML = pizzas.map(pizza => createPizzaCard(pizza)).join('');
        container.innerHTML = pizzasHTML;
    }, 500);
}

// Funzione per aggiungere una nuova pizza (per future implementazioni CRUD)
function addPizza(pizza) {
    const newId = Math.max(...pizzas.map(p => p.id)) + 1;
    const newPizza = { ...pizza, id: newId };
    pizzas.push(newPizza);
    renderPizzas();
}

// Funzione per rimuovere una pizza (per future implementazioni CRUD)
function removePizza(id) {
    const index = pizzas.findIndex(pizza => pizza.id === id);
    if (index !== -1) {
        pizzas.splice(index, 1);
        renderPizzas();
    }
}

// Funzione per aggiornare una pizza (per future implementazioni CRUD)
function updatePizza(id, updatedData) {
    const index = pizzas.findIndex(pizza => pizza.id === id);
    if (index !== -1) {
        pizzas[index] = { ...pizzas[index], ...updatedData };
        renderPizzas();
    }
}

// Inizializzazione quando la pagina è caricata
document.addEventListener('DOMContentLoaded', function() {
    console.log('🍕 La Mia Pizzeria - Applicazione caricata!');
    console.log(`Trovate ${pizzas.length} pizze nel menu`);
    renderPizzas();
});

// Esporta le funzioni per uso futuro
window.PizzeriaApp = {
    pizzas,
    addPizza,
    removePizza,
    updatePizza,
    renderPizzas
};