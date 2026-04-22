<template>
  <div>
    <h3>流程测试</h3>
    <textarea v-model="flow" rows="10" cols="50" />
    <button @click="run">运行</button>
    <pre>{{ result }}</pre>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const flow = ref(`{
  "name": "demo",
  "steps": [
    {
      "url": "https://jsonplaceholder.typicode.com/posts/1",
      "method": "GET",
      "extract": {"userId": "userId"}
    },
    {
      "url": "https://jsonplaceholder.typicode.com/posts",
      "method": "POST",
      "data": {"userId": "${userId}"}
    }
  ]
}`)

const result = ref('')

const run = async () => {
  const save = await axios.post('http://127.0.0.1:8000/flow/save', JSON.parse(flow.value))
  const id = save.data.flow_id
  const res = await axios.post(`http://127.0.0.1:8000/flow/run?flow_id=${id}`)
  result.value = JSON.stringify(res.data, null, 2)
}
</script>
