<template>
    <div>
     <nav-header/>
      <router-view></router-view>
    </div>
</template>

<script>
import NavHeader from '@/components/Header'
export default {
 components:{
   NavHeader,
 }
}
</script>

<style>

</style>