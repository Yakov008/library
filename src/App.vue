<template>
  <div id="app">
    <header class="app-header">
      <nav>
        <router-link to="/">Главная</router-link>
        <router-link to="/books">Список книг</router-link>
      </nav>
    </header>

    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',
}
</script>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background: #ffffff;
  color: #2c3e50;
}

#app {
  min-height: 100vh;
}

.app-header {
  padding: 28px 48px 12px;
}

.app-header nav {
  display: flex;
  gap: 20px;
}

.app-header a {
  color: #13b38b;
  text-decoration: none;
  font-weight: 600;
}

.app-header a:hover,
.app-header a.router-link-active {
  text-decoration: underline;
}

.app-main {
  padding: 24px 48px 48px;
}

@media (max-width: 640px) {
  .app-header,
  .app-main {
    padding-left: 18px;
    padding-right: 18px;
  }
}
</style>
