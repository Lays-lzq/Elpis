<template>
  <div>
    <h1>Page2</h1>
    <el-input
      style="width: 200px;"
      v-model="content"
      type="text"
    />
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
