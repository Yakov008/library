<template>
  <section class="home-view">
    <h1>Добро пожаловать в Онлайн-библиотеку</h1>
    <p>Выберите интересующую вас книгу или добавьте новую.</p>
  </section>
</template>

<script>
export default {
  name: 'HomeView',
}
</script>

<style scoped>
.home-view h1 {
  margin: 0 0 10px;
  font-size: 42px;
  line-height: 1.15;
  color: #2c3e50;
}

.home-view p {
  margin: 0;
  color: #546a77;
  font-size: 18px;
}

@media (max-width: 640px) {
  .home-view h1 {
    font-size: 30px;
  }
}
</style>
