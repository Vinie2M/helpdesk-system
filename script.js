const ticketForm = document.getElementById("ticketForm");
const ticketList = document.getElementById("ticketList");
const clearAllBtn = document.getElementById("clearAllBtn");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const ticketCount = document.getElementById("ticketCount");

let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

function saveTickets() {
  localStorage.setItem("tickets", JSON.stringify(tickets));
}

function renderTickets() {
  ticketList.innerHTML = "";

  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedStatus = statusFilter.value;

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.name.toLowerCase().includes(searchTerm) ||
      ticket.category.toLowerCase().includes(searchTerm);

    const matchesStatus =
      selectedStatus === "Todos" || ticket.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  // Contador
  ticketCount.textContent = `Total de chamados: ${filteredTickets.length}`;

  if (filteredTickets.length === 0) {
    ticketList.innerHTML =
      '<p class="empty-message">Nenhum chamado encontrado.</p>';
    return;
  }

  filteredTickets.forEach((ticket) => {
    const ticketElement = document.createElement("div");
    ticketElement.classList.add("ticket");

    const priorityClass = ticket.priority.toLowerCase();

    ticketElement.innerHTML = `
      <div class="ticket-top">
        <h3>
          ${ticket.name} - ${ticket.category}
          <span class="priority ${priorityClass}">${ticket.priority}</span>
        </h3>
        <span class="status ${ticket.status.toLowerCase()}">${ticket.status}</span>
      </div>
      <p><strong>Setor:</strong> ${ticket.sector}</p>
      <p><strong>Descrição:</strong> ${ticket.description}</p>
      <p><strong>Data:</strong> ${ticket.date}</p>
      <div class="actions">
        <button class="secondary-btn" onclick="toggleStatus(${ticket.id})">
          ${ticket.status === "Aberto" ? "Fechar Chamado" : "Reabrir Chamado"}
        </button>
        <button class="danger-btn" onclick="deleteTicket(${ticket.id})">
          Excluir
        </button>
      </div>
    `;

    ticketList.appendChild(ticketElement);
  });
}

// Criar chamado
ticketForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const sector = document.getElementById("sector").value.trim();
  const category = document.getElementById("category").value;
  const priority = document.getElementById("priority").value;
  const description = document.getElementById("description").value.trim();

  const newTicket = {
    id: Date.now(),
    name,
    sector,
    category,
    priority,
    description,
    status: "Aberto",
    date: new Date().toLocaleString("pt-BR"),
  };

  tickets.push(newTicket);
  saveTickets();
  renderTickets();
  ticketForm.reset();
});

// Alternar status
function toggleStatus(id) {
  tickets = tickets.map((ticket) => {
    if (ticket.id === id) {
      return {
        ...ticket,
        status: ticket.status === "Aberto" ? "Fechado" : "Aberto",
      };
    }
    return ticket;
  });

  saveTickets();
  renderTickets();
}

// Excluir chamado
function deleteTicket(id) {
  tickets = tickets.filter((ticket) => ticket.id !== id);
  saveTickets();
  renderTickets();
}

// Excluir todos
clearAllBtn.addEventListener("click", function () {
  if (confirm("Tem certeza que deseja excluir todos os chamados?")) {
    tickets = [];
    saveTickets();
    renderTickets();
  }
});

// Filtros
searchInput.addEventListener("input", renderTickets);
statusFilter.addEventListener("change", renderTickets);

// Limpar filtros
clearFiltersBtn.addEventListener("click", function () {
  searchInput.value = "";
  statusFilter.value = "Todos";
  renderTickets();
});

// Inicializar
renderTickets();