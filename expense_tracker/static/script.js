document.getElementById("expenseForm").addEventListener("submit", async function(e){
    e.preventDefault();

    const title = document.getElementById("title").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;
    const note = document.getElementById("note").value;

    await fetch("/add", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({title, amount, category, date, note})
    });

    this.reset();
    loadExpenses();
});

async function loadExpenses(){
    const res = await fetch("/history");
    const data = await res.json();
    const history = document.getElementById("history");
    history.innerHTML = "";

    data.forEach(exp => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${exp.title}</strong> — ₹${exp.amount}<br>
            <span class="tag">${exp.category}</span> | ${exp.date}
            ${exp.note ? `<br><small>${exp.note}</small>` : ""}
        `;
        history.appendChild(li);
    });
}
loadExpenses(); 

