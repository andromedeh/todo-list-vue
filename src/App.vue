<template>
    <div class="px -3 py-10 md:px-10">
        <div class="w-full sm:w-1/2 lg:w-1/3 mx-auto">
            <TodoSpinner v-if="loading"/>
            
            <template v-else>
                <TodoForm/>
                <TodoItems v-if="store.todos.length"/>
                <TodoEmpty v-else/>
            </template>
        </div>
    </div>
</template>

<script setup lang="ts">
  import TodoEmpty from './components/TodoEmpty.vue';
  import TodoForm from './components/TodoForm.vue';
  import TodoItems from './components/TodoItems.vue';
  import TodoSpinner from './components/TodoSpinner.vue';
  import { ref, onMounted, onUpdated} from 'vue'
  import { useAppStore } from './store/app.ts';
  const store = useAppStore()
  const loading = ref(false)

  onMounted(async () => {
    loading.value = true
    store.getTodos().finally(() => {
        loading.value = false
    })
  })

</script>
