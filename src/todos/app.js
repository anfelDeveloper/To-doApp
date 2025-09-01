import html from './app.html?raw'
import todoStore, { Filters } from '../store/todo.store'
import { renderTodos,renderPending } from './use-cases';

const ElementIds = {
    clearCompleted:'.clear-completed',
    todoList: '.todo-list',
    newTodoInput:  '#new-todo-input',
    todoFilters: '.filtro',
    pendinCountLabel: '#pending-count'
}

export const App = (elementId) =>{

    const displayTodos = () =>{
        const todos = todoStore.getTodos(todoStore.getCurrentFilter());
        renderTodos(ElementIds.todoList,todos)
        updatePendingCount()
        
    }

    const updatePendingCount = () =>{
      renderPending(ElementIds.pendinCountLabel);
    }

    (()=>{
        const app = document.createElement('div');
        app.innerHTML = html;
        document.querySelector(elementId).append(app)
        displayTodos()
    })()
    
  //Referencias Html

    const newDescriptionInput  = document.querySelector(ElementIds.newTodoInput)
    const todoListUL = document.querySelector(ElementIds.todoList)
    const clearCompletedButton = document.querySelector(ElementIds.clearCompleted)
    const filterList = document.querySelectorAll(ElementIds.todoFilters)


  ///Listeners
  newDescriptionInput.addEventListener('keyup', (event)=>{
    if (event.keyCode !== 13) return;
    if (event.target.value.trim().length === 0) return;

    todoStore.addTodo( event.target.value)
    displayTodos();
    event.target.value = ''
  })

  todoListUL.addEventListener('click', (event) => {
    const element = event.target.closest('[data-id]');
    todoStore.toggleTodo(element.getAttribute('data-id'));
    displayTodos()
  })

  todoListUL.addEventListener('click', (event) => {
    const isDestroyElement = event.target.className === "destroy";
    const element = event.target.closest('[data-id]');
    if(!element || !isDestroyElement)return;
    todoStore.deleteTodo(element.getAttribute('data-id'))
    displayTodos()
  })

  clearCompletedButton.addEventListener('click',()=>{
    todoStore.deleteCompleted()
    displayTodos()
  })

filterList.forEach(element => {
  element.addEventListener('click',(element)=>{
    filterList.forEach(el => el.classList.remove('selected'))
    element.target.classList.add('selected');


    switch (element.target.text) {
      case 'Todos':
          todoStore.setFilter(Filters.All)
        break;
        
      case 'Pendientes':
          todoStore.setFilter(Filters.Pending)
        break;
        
      case 'Completados':
          todoStore.setFilter(Filters.Completed)
        break;  
    }

    displayTodos()
  })
})


}