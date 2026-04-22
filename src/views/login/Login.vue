<template>
  <div class="login-page">
    <!-- 左侧 -->
    <div class="left">
      <div class="content">
        <h1>AI 测试工具</h1>
        <div class="shapes">
          <div class="circle"></div>
          <div class="circle small"></div>
        </div>
      </div>
    </div>

    <!-- 右侧 -->
    <div class="right">
      <div class="login-box">
        <h2>欢迎回来 👋</h2>
        <p class="desc">请登录你的账户</p>

        <el-form :model="form" :rules="rules" ref="formRef">

          <!-- 用户名 -->
          <el-form-item prop="username">
            <el-input
                v-model="form.username"
                placeholder="用户名"
                size="large"
                @input="clearError('username')"
            />
          </el-form-item>

          <!-- 密码 -->
          <el-form-item prop="password">
            <el-input
                v-model="form.password"
                type="password"
                placeholder="密码"
                size="large"
                @input="clearError('password')"
            />
          </el-form-item>

          <el-button
              type="primary"
              size="large"
              class="btn"
              :loading="loading"
              @click="login"
          >
            登录
          </el-button>

        </el-form>

        <div class="extra">
          <span>记住我</span>
          <span class="link">忘记密码？</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { setToken, loginApi } from '@/utils/auth'

const router = useRouter()
const loading = ref(false)

const formRef = ref()

// 🔥 后端错误容器
const backendErrors = reactive({
  username: '',
  password: ''
})

const form = reactive({
  username: '',
  password: ''
})

// ✅ 校验规则（关键）
const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    {
      validator: () => {
        if (backendErrors.username) {
          return Promise.reject(backendErrors.username)
        }
        return Promise.resolve()
      },
      trigger: 'change'
    }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    {
      validator: () => {
        if (backendErrors.password) {
          return Promise.reject(backendErrors.password)
        }
        return Promise.resolve()
      },
      trigger: 'change'
    }
  ]
}

// 🔥 清除错误（输入时恢复正常）
const clearError = (field) => {
  backendErrors[field] = ''
  formRef.value?.clearValidate(field)
}

// 登录
const login = async () => {
  formRef.value.validate(async (valid) => {
    if (!valid) return

    try {
      loading.value = true

      const res = await loginApi(form)

      if (res.code === 20000) {
        setToken(res.data.token)
        await router.push('/')
      } else {
        // 🔥 关键：后端错误注入
        // 假设只返回密码错误（常见情况）
        backendErrors.password = res.message || '密码错误'
        formRef.value.validateField('password')
      }

    } catch (err) {
      backendErrors.password = '网络错误，请稍后重试'
      formRef.value.validateField('password')
    } finally {
      loading.value = false
    }
  })
}
</script>
<style scoped>
.login-page {
  display: flex;
  height: 100vh;
}

/* 左侧 */
.left {
  flex: 1;
  background: linear-gradient(135deg, #6c63ff, #5a54e6);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.content {
  text-align: center;
}

.content h1 {
  font-size: 36px;
  margin-bottom: 10px;
}

.content p {
  opacity: 0.8;
}

/* 装饰 */
.shapes {
  margin-top: 40px;
  position: relative;
}

.circle {
  width: 120px;
  height: 120px;
  background: rgba(255,255,255,0.2);
  border-radius: 50%;
  margin: 0 auto;
}

.circle.small {
  width: 60px;
  height: 60px;
  margin-top: 20px;
}

/* 右侧 */
.right {
  width: 800px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
}

/* 登录框 */
.login-box {
  width: 300px;
}

.login-box h2 {
  margin-bottom: 10px;
}

.desc {
  color: #999;
  margin-bottom: 20px;
}

.btn {
  width: 100%;
  margin-top: 20px;
}

.extra {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
  font-size: 13px;
  color: #999;
}

.link {
  cursor: pointer;
  color: #409eff;
}
</style>