import { ref } from 'vue'

export function useCounter() {
  const count = ref(0)
  function isPositive() {
    return count.value > 0
  }

  return { isPositive }
}
