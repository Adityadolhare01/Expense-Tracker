// Array to store all entries (this is our "data")
let entries = [];

// Get references to elements we need often
const listEl = document.getElementById('list');
const totalIncomeEl = document.getElementById('totalIncome');
const totalExpenseEl = document.getElementById('totalExpense');
const balanceEl = document.getElementById('balance');

// Add a new entry
function addEntry() {
  const desc = document.getElementById('desc').value.trim();
  const amount = parseFloat(document.getElementById('amount').value);
  const type = document.getElementById('type').value;

  // Basic validation
  if (desc === '' || isNaN(amount) || amount <= 0) {
    alert('Please enter a valid description and amount.');
    return;
  }

  // Create entry object and add to array
  const entry = {
    id: Date.now(),   // unique id using current timestamp
    desc: desc,
    amount: amount,
    type: type
  };

  entries.push(entry);

  // Clear input fields after adding
  document.getElementById('desc').value = '';
  document.getElementById('amount').value = '';

  render();
}

// Delete an entry by id
function deleteEntry(id) {
  entries = entries.filter(entry => entry.id !== id);
  render();
}

// Update totals and re-draw the list
function render() {
  let income = 0;
  let expense = 0;

  // Calculate totals
  entries.forEach(entry => {
    if (entry.type === 'income') {
      income += entry.amount;
    } else {
      expense += entry.amount;
    }
  });

  const balance = income - expense;

  // Update summary cards
  totalIncomeEl.textContent = '₹' + income.toFixed(2);
  totalExpenseEl.textContent = '₹' + expense.toFixed(2);
  balanceEl.textContent = '₹' + balance.toFixed(2);

  // Clear and rebuild the list
  listEl.innerHTML = '';

  if (entries.length === 0) {
    listEl.innerHTML = '<p class="empty-msg">No entries yet. Add one above 👆</p>';
    return;
  }

  entries.forEach(entry => {
    const li = document.createElement('li');
    li.className = entry.type;

    li.innerHTML = `
      <span>${entry.desc}</span>
      <span class="amount ${entry.type}">
        ${entry.type === 'income' ? '+' : '-'}₹${entry.amount.toFixed(2)}
      </span>
      <button onclick="deleteEntry(${entry.id})">✖</button>
    `;

    listEl.appendChild(li);
  });
}

// Initial render (shows empty state on page load)
render();