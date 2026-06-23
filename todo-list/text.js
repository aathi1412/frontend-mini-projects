    let arr = JSON.parse(localStorage.getItem('todoList')) || [];

    document.querySelector('.js-todo-button').addEventListener('click', () => {
        toDoList();
    })
    
function toDoList(){

    const input = document.querySelector('.to-do-input');
    const list = input.value;

    const inputDate = document.querySelector('.to-do-date');
    const date = inputDate.value;

    arr.push({list, date});
    renderToDoList();
    input.value = '';
    inputDate.value = '';
    saveToStorage();

}

function renderToDoList(){
    let totalHTML = '';

    arr.forEach((container_obj, i) => {
        const { list,date } = container_obj;

        let html = ` 
        <div>${list}</div>
        <div>${date}</div> 
        <button class="button-delete js-delete-button">
            Delete
        </button>
        `;

        totalHTML += html;
    });
        
    document.querySelector('.js-div-list').innerHTML = totalHTML;

    document.querySelectorAll('.js-delete-button').forEach((deleteButton, i) => {
        deleteButton.addEventListener('click', () => {
            arr.splice(i, 1);
            renderToDoList();
            saveToStorage();
        });
    });

}

function saveToStorage(){
    localStorage.setItem('todoList', JSON.stringify(arr));
}