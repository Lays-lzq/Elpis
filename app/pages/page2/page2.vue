<template>
  <div>
    <h1>Page1</h1>
    <input
      v-model="content"
      type="text"
    >
    <div>{{ content }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import utils from '$common/utils'
console.log(utils.formatTime(new Date()))
const content = ref('')
</script>

<style lang="less" scoped>
h1 {
  color: blue;
}
</style>
