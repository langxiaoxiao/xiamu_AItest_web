<template>
  <el-container class="layout">

    <!-- 左侧菜单 -->
    <el-aside width="220px" class="aside">
      <div class="logo">AI Platform</div>

      <el-menu
          :default-active="activeMenu"
          router
          class="menu"
      >
        <el-sub-menu index="1">
          <template #title>仪表盘</template>
          <el-menu-item index="/dashboard">工作台</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="2">
          <template #title>项目管理</template>
          <el-menu-item index="/project">项目列表</el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>

    <!-- 右侧 -->
    <el-container>

      <!-- 顶部 -->
      <el-header class="header">
        <div class="left">
          <!-- 面包屑 -->
          <el-breadcrumb separator="/">
            <el-breadcrumb-item>仪表盘</el-breadcrumb-item>
            <el-breadcrumb-item>工作台</el-breadcrumb-item>
          </el-breadcrumb>
        </div>

        <div class="right">
          <!-- 用户 -->
          <el-dropdown>
            <div class="user">
              <el-avatar
                  size="32"
                  :src="userAvatar || defaultAvatar"
                  @error="handleError"
              />
              <span>naneru</span>
            </div>

            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item disabled>
                  <div>
                    <div>naneru</div>
                    <div style="font-size:12px;color:#999">
                      139xxxx@qq.com
                    </div>
                  </div>
                </el-dropdown-item>

                <el-dropdown-item>用户设置</el-dropdown-item>
                <el-dropdown-item divided @click="logout">
                  退出登录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 内容区 -->
      <el-main class="main">
        <router-view />
      </el-main>

    </el-container>
  </el-container>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import defaultAvatar from '@/assets/avatar.png'
const route = useRoute()
const router = useRouter()

const activeMenu = route.path

const logout = () => {
  localStorage.removeItem('token')
  router.push('/login')
}
</script>

<style scoped>
.layout {
  height: 100vh;
}

/* 左侧 */
.aside {
  background: #fff;
  border-right: 1px solid #eee;
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  padding-left: 20px;
  font-weight: bold;
  font-size: 18px;
}

/* 顶部 */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  border-bottom: 1px solid #eee;
}

/* 用户 */
.user {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

/* 内容区 */
.main {
  background: #f5f7fa;
}
</style>