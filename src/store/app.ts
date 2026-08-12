import { defineStore } from 'pinia'
import axios from 'axios'

type Todo = {
    id: string
    title: string,
    completed: boolean
}

type CreateTodo = {
    title: string,
    completed: boolean
}

export const useAppStore = defineStore('app', {
    state: () => ({ 
        todos: [] as Todo[]
     }),
    getters: {
    },
    actions: { 
        storeTodos(payload: Todo[]){
            this.todos = payload
        },

        async getTodos() {
            await new Promise(resolve => setTimeout(resolve, 600))
            const response = await axios.get<Todo[]>(
                'http://localhost:3000/todos'
            )
            this.storeTodos(response.data)
        },

        async addTodo(data: CreateTodo){
            const response = await axios.post('http://localhost:3000/todos', data)
            this.todos.push(response.data)
        },

        async updateTodo(data: Todo){
            const response = await axios.patch(`http://localhost:3000/todos/${data.id}`, data)
            const index = this.todos.findIndex(todo => todo.id === data.id)
            if (index !== -1) {
                this.todos[index] = response.data
            }
        },

        async deleteTodo(id: string){
            await axios.delete(`http://localhost:3000/todos/${id}`)
            this.todos = this.todos.filter(todo => todo.id !== id)
        }
    }, 
})