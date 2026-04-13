<template>
  <label class="filter-block">
    <span>Категория</span>
    <select :value="modelValue" @change="updateValue($event.target.value)">
      <option value="">Все категории</option>
      <option v-for="category in categories" :key="category" :value="category">
        {{ category }}
      </option>
    </select>
  </label>
</template>

<script>
export default {
  name: 'CategoryFilter',
  props: {
    categories: {
      type: Array,
      default: () => [],
    },
    modelValue: {
      type: String,
      default: '',
    },
  },
  emits: ['update:modelValue'],
  methods: {
    updateValue(value) {
      this.$emit('update:modelValue', value)
    },
  },
}
</script>

<style scoped>
.filter-block {
  display: grid;
  gap: 6px;
  min-width: 200px;
  color: #395161;
  font-weight: 600;
}

select {
  padding: 10px 12px;
  border: 1px solid #cfdde3;
  border-radius: 6px;
  font-size: 14px;
}
</style>
