<template>
  <div>
    <h1>Page1</h1>
    <el-input
      v-model="content"
      style="width: 200px;"
      type="text"
    />
    <el-table :data="tableData">
      <el-table-column prop="name" label="Name" />
      <el-table-column prop="age" label="Age" />
      <el-table-column prop="address" label="Address" />
    </el-table>
    <div>{{ content }}</div>
    <button @click="count++">+</button>
    <button @click="count--">-</button>
    <div>{{ count }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import utils from '$common/utils'
import curl from '../common/curl'
import { onMounted } from 'vue'

const content = ref('')
const count = ref(2)
console.log(utils.formatTime(new Date()))

const tableData = ref([])

onMounted(() => {
  console.log('onMounted')
  curl({
    method: 'get',
    url: '/api/project/getList',
  })
    .then(res => {
      tableData.value = res.data
    })
    .catch(err => {
      console.error(err)
    })
})
</script>

<style lang="less" scoped>
h1 {
  color: red;
}
</style>
