<style scoped>
/* 禁止选中文本 */
.no-select {
  user-select: none; /* 标准语法 */
  -webkit-user-select: none; /* 兼容 Safari/苹果设备 */
  -moz-user-select: none; /* 兼容火狐 */
  -ms-user-select: none; /* 兼容 IE/Edge */
}
.header-menu {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  width: 800px;
  position: absolute;
  right: 50px;
}

.header-menu .topbar-login{
    width: 200px;
}
</style>
<template>
  <div class="site-header" style="clear:both;">
    <div class="container no-select">
      <div class="header-logo">
        <a href="/yxshop/">
          <h1 title>YOUXUAN SHOP</h1>
          <h1>优选商城</h1>
        </a>
      </div>

      <div class="header-menu">
        

        

        <div class="topbar-info" id="ECS_MEMBERZONE">
            <router-link to="/" class="iconfont">首页</router-link>
        </div>

        <div class="topbar-info" id="ECS_MEMBERZONE">
            <router-link to="/couponCenter" class="iconfont">领券中心</router-link>
        </div>

        <!-- <div class="container-user"> -->
        <div class="topbar-cart" id="ECS_CARTINFO">
          <a class="cart-mini" style="position:relative;">
            <!-- <i class="iconfont">&#xe60c;</i>  -->
            <router-link to="/cart" class="iconfont">&#xe60c;购物车</router-link>
            <div class="mini-cart-num J_cartNum" v-if="$store.state.cartCount">
              <span class="badge-dot">{{$store.state.cartCount}}</span>
            </div>
            <!-- <span class="mini-cart-num J_cartNum" id="hd_cartnum" style="color:red">({{ $store.state.cartCount}})</span> -->
          </a>
        </div>
        <div class="topbar-cart" id="ECS_CARTINFO">
          <a class="cart-mini" style="position:relative;">
            <!-- <i class="iconfont">&#xe60c;</i>  -->
            <router-link to="/order" class="iconfont">&#xe60c;我的订单</router-link>
            <div class="mini-cart-num J_cartNum" v-if="$store.state.orderCount">
              <span class="badge-dot">{{$store.state.orderCount}}</span>
            </div>
            <!-- <span class="mini-cart-num J_cartNum" id="hd_cartnum" style="color:red">({{$store.state.orderCount}})</span> -->
          </a>
        </div>
       

        <div class="topbar-info" id="ECS_MEMBERZONE">
          <a class="link" rel="nofollow" @click="toAdmin()">后台管理</a>
        </div>

        <div class="topbar-login" id="ECS_MEMBERZONE">
          <span>{{nickName}}</span>
          <span class="sep" v-if="nickName">|</span>
          <a class="link" rel="nofollow" @click="$store.state.isLogin = true;loginShow = true">用户登录</a>
          <span class="sep" v-if="nickName">|</span>
          <a class="link" @click="logout" v-if="nickName" rel="nofollow">退出</a>
          <div>
          <a @click="addCount()" class="mini-cart-num J_cartNum">余额:{{$store.state.balance}}</a>

          </div>
        </div>
      </div>

      <!-- </div> -->
    </div>
    <div id="J_navMenu" class="header-nav-menu" style="display: none;">
      <div class="container"></div>
    </div>

    <!-- 登录框 -->
    <div class="md-modal modal-msg md-modal-transition" :class="{'md-show':$store.state.isLogin}">
      <div class="md-modal-inner">
        <div class="md-top">
          <div class="md-title">用户登录</div>
          <button class="md-close" @click="$store.state.isLogin = false">关闭</button>
        </div>
        <div class="md-content" v-if="loginShow">
          <div class="confirm-tips">
            <div class="error-wrap" v-if="passworderror">
              <span class="error error-show">用户名或密码错误</span>
            </div>
            <ul>
              <li class="regi_form_input">
                <input type="text" tabindex="1" name="loginname" v-model="userName" placeholder="User Name" data-type="loginname" class="regi_login_input regi_login_input_left" />
              </li>
              <li class="regi_form_input noMargin">
                <i class="icon IconPwd"></i>
                <input
                  type="password"
                  tabindex="2"
                  name="password"
                  v-model="userPwd"
                  placeholder="Password"
                  class="regi_login_input regi_login_input_left login-input-no input_text"
                  @keyup.enter="login"
                />
              </li>
            </ul>
            <div class="error-wrap">
              <a class="error error-show" style="color:blue" @click="loginShow = false">还未注册</a>
            </div>
          </div>
          <div class="login-wrap">
            <a href="javascript:;" class="btn-login" @click="login">登录</a>
            <!-- <a style="margin-top:20px" class="btn-login" @click="loginShow = false">还未注册</a> -->
          </div>
        </div>

        <div class="md-content" v-else>
          <div class="confirm-tips">
            <div class="error-wrap" v-if="passworderror">
              <span class="error error-show">用户名或密码错误</span>
            </div>
            <ul>
              <li class="regi_form_input">
                <input type="text" tabindex="1" name="loginname" v-model="userName" placeholder="User Name" data-type="loginname" class="regi_login_input regi_login_input_left" />
              </li>
              <li class="regi_form_input noMargin">
                <i class="icon IconPwd"></i>
                <input
                  type="password"
                  tabindex="2"
                  name="password"
                  v-model="userPwd"
                  placeholder="Password"
                  class="regi_login_input regi_login_input_left login-input-no input_text"
                  @keyup.enter="login"
                />
              </li>
            </ul>
            <div class="error-wrap">
              <a class="error error-show" style="color:blue" @click="loginShow = true">去登录</a>
            </div>
          </div>
          <div class="login-wrap">
            <a href="javascript:;" class="btn-login" @click="fetchRegister()">注册</a>
            <!-- <a style="margin-top:20px" class="btn-login" @click="loginShow = true">去登录</a> -->
          </div>
        </div>
      </div>
    </div>
    <div class="md-overlay" v-if="$store.state.isLogin" @click="$store.state.isLogin = false"></div>
  </div>
</template>
<script>
import axios from 'axios'
import {
  login,
  register,
  checkLogin,
  loginOut,
  addBalance,
  getBalance,
  getOrderCount,
  getcartCount,
} from '../api/user'
import { getUser } from '../api/user'

export default {
  data() {
    return {
      nickName: '', // 显示的昵称
      userName: 'pmc2', // 输入的用户名
      userPwd: '121234', // 输入的用户密码
      loginModalFlag: false, // 控制模态框和遮罩层的显示隐藏
      count: 0,
      orderCount: 0,
      cartCount: 0,
      passworderror: false,
      loginShow: true,
    }
  },
  created() {
    // this.getcheckLogin()
    // this.getCount()
    // this.nickName = localStorage.getItem('nickName')
    this.fetchGetUser()

    Promise.all([
      this.$store.dispatch('fetchGetBalance'),
      this.$store.dispatch('fetchGetOrderCount'),
      this.$store.dispatch('fetchGetCartCount'),
    ])
  },
  methods: {
    fetchGetUser(){
        getUser().then(res=>{
            this.nickName = res.data.user.username
        })
    },
    toAdmin(){
        let token = localStorage.getItem('token')
         // 🚀 使用 process.env 动态读取
        const isDev = process.env.NODE_ENV === 'development';
      // 本地跑 8081，线上走 /admin 路径
      const adminUrl = isDev ? 'http://localhost:8081' : '/admin';
      location.href = `${adminUrl}/?token=${token}`;

    },
    fetchGetcartCount() {
      getcartCount().then((res) => {
        if (res.code == 200) {
          this.cartCount = res.data
        }
      })
    },

    addCount() {
      addBalance({
        balance: 9999,
      })
      // this.getCount()
      this.$store.dispatch('fetchGetBalance')
    },

    getCount() {
      getBalance().then((res) => {
        this.count = res.data.balance
      })
    },
    login() {
      login({
        username: this.userName,
        password: this.userPwd,
      }).then((result) => {
        if (result.code == 200) {
          let res = result.data
          this.nickName = res.username
          localStorage.setItem('nickName', this.nickName)
          this.loginModalFlag = false
          let token = res.token
          let userId = res.userId

          localStorage.setItem('token', token)
          localStorage.setItem('userId', userId)

          this.$message.success('登录成功')
          setTimeout(() => {
            window.location.reload() // 跳转到登录页
          }, 1000)
        } else {
          this.passworderror = true
        }
      })
    },

    fetchRegister() {
      register({
        username: this.userName,
        password: this.userPwd,
      }).then((result) => {
        if (result.code == 200) {
          this.$message.success('注册成功')
          setTimeout(() => {
            this.loginShow = true
          }, 500)
        } else {
        }
      })
    },
    getcheckLogin() {
      checkLogin().then((result) => {
        if (localStorage.getItem('token')) {
          this.loginModalFlag = false
        } else {
          this.loginModalFlag = true
        }
        // let res = result.data;
        // this.nickName = res.result;
      })
    },
    logout() {
      loginOut().then((result) => {
        let res = result.data
        this.nickName = ''
        localStorage.clear()
        location.reload()
        console.log(res)
      }).catch(err=>{
        this.nickName = ''
        localStorage.clear()
        // location.reload()
      })
    },
  },
}
</script>