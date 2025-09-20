let list = JSON.parse(localStorage.getItem('list') || '[]');
list.forEach(addItem);
btn.onclick = () => {
    let text = add.value;
    if (!text) return;
    let item = { id: list.length.toString(), text };
    list.push(item);
    localStorage.setItem('list', JSON.stringify(list));
    addItem(item);
    add.value = '';
};

todoList.onclick = (e) => {
    if (!e.target.classList.contains('delete-btn')) return;
    let id = e.target.parentElement.getAttribute('data-id');
    list = list.filter(item => item.id !== id);
    localStorage.setItem('list', JSON.stringify(list));
    e.target.parentElement.remove();
};

function addItem(item) {
    let li = document.createElement('li');
    li.setAttribute('data-id', item.id);
    li.innerHTML = `
        <span>${item.text}</span>
        <button class="delete-btn">Xóa</button>
    `;
    todoList.appendChild(li);
}
