<script setup lang="ts">
import { onBeforeUnmount, onScopeDispose, onUnmounted } from 'vue'
import { useCounter } from '../composables/useCounter'

const { isPositive } = useCounter()
onScopeDispose(() => {
  console.log('scope disposed')
})
onUnmounted(() => {
  console.log('unmounted')
})
onBeforeUnmount(() => {
  console.log('before unmounted')
})
</script>

<template>
  <div>
    <p v-if="isPositive()">The counter is positive</p>
    <p v-else>The counter is not positive</p>
  </div>
</template>
