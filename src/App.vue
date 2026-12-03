<template>
  <div id="app" >
    <!-- <img src="./assets/logo.png"> -->
    <router-view/>
  </div>
</template>

<script>
export default {
  name: 'app',
  // B 端后台（8081）处理代码
  created() {
    // 从网址栏里解析出 token
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    
    if (token) {
      localStorage.setItem('token', token); // 🚀 存到 B 端自己的 localStorage
      // 并且把 URL 里的 token 抹掉，防止被用户复制或者留在历史记录里
      window.history.replaceState({}, document.title, window.location.pathname); 
    }
  }
};
</script>

<style>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  /* margin-top: 60px; */
}
</style>
