<template>
  <div>
    <h1>Page1</h1>
    <input
      v-model="content"
      type="text"
    >
    <div>{{ content }}</div>
    <button @click="count++">+</button>
    <button @click="count--">-</button>
    <div>{{ count }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import utils from '$common/utils'
const content = ref('')
const count = ref(2)
console.log(utils.formatTime(new Date()))
</script>

<style lang="less" scoped>
h1 {
  color: red;
}
</style>
