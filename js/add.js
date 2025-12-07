// add.js — Add expense page logic

// get exchange rates to convert to USD (uses exchangerate.host free endpoint)
async function fetchRates(base='USD'){
  try{
    const res = await fetch('https://api.exchangerate.host/latest?base='+base);
    if(!res.ok) throw new Error('Rate fetch failed');
    const json = await res.json();
    return json.rates;
  }catch(e){ console.error(e); return null }
}

function getExpenses(){
  const raw = localStorage.getItem('smartexpense_expenses') || '[]';
  try{ return JSON.parse(raw);}catch(e){ return [] }
}
function saveExpenses(list){ localStorage.setItem('smartexpense_expenses', JSON.stringify(list)); }

function saveBudgetIfProvided(v){ if(v && !isNaN(v)) localStorage.setItem('smartexpense_budget', String(Number(v))); }

async function handleSubmit(e){
  e.preventDefault();
  const title = document.getElementById('title').value.trim();
  const amount = parseFloat(document.getElementById('amount').value);
  const currency = document.getElementById('currency').value;
  const category = document.getElementById('category').value;
  const date = document.getElementById('date').value;
  const errEl = document.getElementById('form-error'); errEl.textContent = '';

  if(!title || !date || !amount || amount<=0){ errEl.textContent = 'Please provide valid title, amount and date.'; return }

  // convert to USD
  let amountUSD = amount;
  if(currency !== 'USD'){
    // convert amount (currency -> USD)
    const rates = await fetchRates(currency);
    if(!rates || !rates['USD']){ errEl.textContent = 'Currency conversion failed — please try again later.'; return }
    amountUSD = amount * (1 / rates['USD']);
    // Note: exchangerate.host returns rates where base is currency; we invert accordingly
  }

  const expenses = getExpenses();
  const id = Date.now().toString();
  expenses.push({id,title,amount,amountUSD, currency, category, date});
  saveExpenses(expenses);

  // optional: update budget if user typed it in a hidden field (not implemented) — keep simple

  // redirect to dashboard
  window.location.href = 'index.html';
}

window.addEventListener('DOMContentLoaded', ()=>{
  // set default date to today
  const date = document.getElementById('date');
  date.value = new Date().toISOString().slice(0,10);
  document.getElementById('expense-form').addEventListener('submit', handleSubmit);
});
