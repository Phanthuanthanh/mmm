loadList();
function loadList() {
    let list = JSON.parse(localStorage.getItem('employees')) || [];
    let table = document.getElementById('employeeList');
    table.innerHTML = '';
    list.forEach((item, i) => {
        let row = document.createElement('tr');
        let cell1 = document.createElement('td');
        cell1.textContent = i + 1;
        row.appendChild(cell1);
        let cell2 = document.createElement('td');
        cell2.textContent = item.name;
        row.appendChild(cell2);
        let cell3 = document.createElement('td');
        cell3.textContent = item.role;
        row.appendChild(cell3);

        table.appendChild(row);
    });
}

function addItem() {
    let name = document.getElementById('nameInput').value;
    let role = document.getElementById('roleInput').value;
    if (!name || !role) {
        alert("THông tin không hợp lệ");
        return;
    }
    let list = JSON.parse(localStorage.getItem('employees')) || [];
    list.push({ name, role });
    localStorage.setItem('employees', JSON.stringify(list));
    document.getElementById('nameInput').value = '';
    document.getElementById('roleInput').value = '';
    loadList();
}
