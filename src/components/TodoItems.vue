<template> 
    <div class="space-y-2">
        <TodoItem
            v-for="todo in store.todos"
            :key="todo.id"
            :todo="todo"
        />
    </div>
</template>

<script setup lang="ts">
    import TodoItem from './TodoItem.vue';
    import { useAppStore } from '@/store/app.ts';
    const store = useAppStore()
</script>