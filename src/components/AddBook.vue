<template>
  <section class="add-book">
    <h2>Добавление новой книги</h2>

    <form @submit.prevent="submitForm">
      <label>
        Название
        <input v-model.trim="form.title" type="text" placeholder="Введите название" />
      </label>

      <label>
        Автор
        <input v-model.trim="form.author" type="text" placeholder="Введите автора" />
      </label>

      <label>
        Категория
        <select v-model="form.category">
          <option disabled value="">Выберите категорию</option>
          <option v-for="category in categoryOptions" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
      </label>

      <label>
        Описание
        <textarea
          v-model.trim="form.description"
          rows="4"
          placeholder="Краткое описание книги"
        />
      </label>

      <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>

      <div class="actions">
        <button type="submit">Сохранить книгу</button>
        <button type="button" class="secondary" @click="$emit('cancel')">Отмена</button>
      </div>
    </form>
  </section>
</template>

<script>
export default {
  name: 'AddBook',
  emits: ['add-book', 'cancel'],
  props: {
    categories: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      form: {
        title: '',
        author: '',
        category: '',
        description: '',
      },
      errorMessage: '',
    }
  },
  computed: {
    categoryOptions() {
      return [...new Set([...this.categories, 'Программирование', 'Художественная литература', 'Научно-популярная'])]
    },
  },
  methods: {
    resetForm() {
      this.form = {
        title: '',
        author: '',
        category: '',
        description: '',
      }
      this.errorMessage = ''
    },
    submitForm() {
      const { title, author, category, description } = this.form

      if (!title || !author || !category || !description) {
        this.errorMessage = 'Заполните все поля формы.'
        return
      }

      this.$emit('add-book', { title, author, category, description })
      this.resetForm()
    },
  },
}
</script>

<style scoped>
.add-book {
  margin-top: 16px;
  padding: 16px;
  border: 1px solid #dbe5e8;
  border-radius: 8px;
  background: #fbfefe;
}

.add-book h2 {
  margin-top: 0;
  color: #2c3e50;
}

form {
  display: grid;
  gap: 12px;
}

label {
  display: grid;
  gap: 6px;
  font-weight: 600;
  color: #395161;
}

input,
select,
textarea {
  padding: 10px 12px;
  border: 1px solid #cfdde3;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
}

textarea {
  resize: vertical;
}

.actions {
  display: flex;
  gap: 10px;
}

button {
  padding: 10px 14px;
  border: 1px solid #13b38b;
  border-radius: 6px;
  background: #13b38b;
  color: #ffffff;
  cursor: pointer;
}

button.secondary {
  background: #ffffff;
  color: #13b38b;
}

.error-message {
  margin: 0;
  color: #c0392b;
}
</style>
