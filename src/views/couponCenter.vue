<style scoped>
.cart-item-head ul li {
  min-width: 200px;
}

.order-header{
  padding: 20px;
  display: flex;
  justify-content: flex-end;
}

.pay_con{
  padding: 20px;
  border: 1px solid salmon;
  margin-top: 20px;
}
.pay_con img{
  width: 200px;
  height: 200px;
}
</style>
<template>
  <div>
    <nav-bread>
      <span>领券中心</span>
    </nav-bread>

    

    <div class="container">

      <div class="order-header">
        <el-form label-width="80px" :inline="true">
          <el-form-item label="名称">
            <el-input clearable v-model="query.keyword"></el-input>
          </el-form-item>

          <el-form-item label="开始时间">
            <el-date-picker
              v-model="query.startTime"
              type="datetime"
              value-format='yyyy-MM-dd HH:mm:ss'
              placeholder="选择日期时间">
            </el-date-picker>
          </el-form-item>

          <el-form-item label="结束时间">
            <el-date-picker
              v-model="query.endTime"
              value-format='yyyy-MM-dd HH:mm:ss'
              type="datetime"
              placeholder="选择日期时间">
            </el-date-picker>
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="getlist('keep')">查询</el-button>
          </el-form-item>
        </el-form>
      </div>
      
      <!-- <el-input  type="text" v-model="query.name"></el-input> -->
      <div class="cart">
        <div class="item-list-wrap">
          <div class="cart-item">
            <div class="cart-item-head">
              <ul>
                <li 
                >名称{{statusMap.id == 3?'desc':statusMap.id == 2?'asc':''}}</li>
                
                <li
                >剩余{{statusMap.total_amount==3?'desc':statusMap.total_amount == 2?'asc':''}}</li>
                <li
                >开始时间</li>
                <li
                >结束时间</li>
                <li>操作</li>
              </ul>
            </div>
            <ul class="cart-item-list" v-if="cartList[0]">
              <li v-for="(item,index) in cartList" :key="index">
                <div class="cart-tab-2">
                  <div class="item-price">{{item.name}}</div>
                </div>
                <div class="cart-tab-2">
                  <div class="item-price">{{item.totalQty - item.received }}</div>
                </div>
                <div class="cart-tab-2">
                  <div class="item-price">{{transformTime(item.startTime)}}</div>
                </div>
                <div class="cart-tab-2">
                  <div class="item-price">{{transformTime(item.endTime)}}</div>
                </div>
                <div class="cart-tab-2">
                  <a v-if="item.status == 1&&item.totalQty - item.received>0" @click="ShowmdPay(item)">领取</a>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <el-pagination
          background
          style="margin-top: 20px; text-align: right;"
          @size-change="getlist('keep')"
          @current-change="getlist('keep')"
          :current-page.sync="query.page"
          :page-sizes="[5, 10, 20, 50]"
          :page-size.sync="query.pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
        ></el-pagination>
      </div>
    </div>
    <nav-footer />

    <modal :mdShow="ismdPay" @close="close()">
      <div slot="message">
        <div>
          <span style="margin-right:20px">支付方式: </span>
          <el-radio-group v-model="payModel">
            <el-radio label="0">
            <img width="30" src="https://gaia-xy.vivo.com.cn/wallet/polaris/a4306e00-86b3-11ef-ad76-8d3f79a26f36.png" alt="">
               微信</el-radio>
            <el-radio label="1">
            <img width="30" src="https://gaia-xy.vivo.com.cn/wallet/polaris/4bc5c6f0-86b5-11ef-81a7-33feff5b0637.png" alt="">
              支付宝</el-radio>
          </el-radio-group>
          <div>
          <div class="pay_con">
            <img :src="paySrc" alt="">

          </div>

          </div>
        </div>
      </div>
      <!-- <div slot="btnGroup">
        <a href="javascript:;" class="btn btn--m" @click="payMent()">确定</a>
        <a href="javascript:;" class="btn btn--m" @click="ismdPay = false">关闭</a>
      </div> -->
    </modal>

    <modal :mdShow="modalConfirm">
      <div slot="message">你确定要删除这个商品吗？</div>
      <div slot="btnGroup">
        <a href="javascript:;" class="btn btn--m" @click="cartDel">确定</a>
        <a href="javascript:;" class="btn btn--m" @click="modalConfirm = false">关闭</a>
      </div>
    </modal>
  </div>
</template>
<script>
import NavHeader from '@/components/Header'
import NavFooter from '@/components/Footer'
import NavBread from '@/components/NavBread'
import Modal from '@/components/Modal'
import { getOrders, goodsPay, cenclePay,setOrderStatus } from '../api/goods'
import {getOrderToken,getStatus} from '../api/user'
import {getCoupon,receive} from '../adminApi/coupon'
import dayjs from 'dayjs'
export default {
  data() {
    return {
      total: 0,
      cartList: [],
      modalConfirm: false,
      productId: '',
      isActive: false,
      orderItem:{},
      payModel:'1',
      paySrc:'',
      query:{
        keyword:'',
        page: 1,
        pageSize: 10,
        startTime:'',
        endTime:''
      },
      status: 1,
      statusMap: {
        id: 1,
        total_amount: 1,
        status: 1,
        created_at: 1,
      },
      timerList: [],
      ismdPay:false,
      timer:null,
      paytimer:null
    }
  },
  computed: {
    checkedCount() {
      var i = 0
      this.cartList.forEach((item) => {
        if (item.checked == '1') i++
      })
      return i
    },
    checkedAllFlag() {
      return this.checkedCount == this.cartList.length
    },
    totalPrice() {
      let money = 0
      this.cartList.forEach((item) => {
        if (item.checked == '1') {
          money += item.price * item.quantity
        }
      })
      return money
    },
  },
  components: {
    NavHeader,
    NavFooter,
    NavBread,
    Modal,
  },
  mounted() {
    this.getlist('created_at')
    this.statusMap.created_at = 2
    // 🚀 核心：页面加载时，开启唯一的全局定时器，每秒执行一次
    this.timer = setInterval(() => {
      this.updateCountdown()
    }, 1000)
   
  },
  beforeDestroy() {
    // 销毁页面，清空全部定时器
    this.timerList.forEach((t) => clearInterval(t))
    this.timerList = []
    clearInterval(this.paytimer)
  },
  methods: {
    close(){
      this.ismdPay = false;
      clearInterval(this.paytimer)

    },
    toDetail(item){
      this.$router.push({
        path:'/orderItem',
        query:item
      })
    },
    formatSec(sec) {
      if (sec <= 0) return '00:00:00'
      const h = Math.floor(sec / 3600)
      const m = Math.floor((sec % 3600) / 60)
      const s = sec % 60
      return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':')
    },
    // 🚀 核心计算函数：统一处理所有订单的倒计时
    updateCountdown() {
      if (!this.cartList || this.cartList.length === 0) return

      const now = dayjs().unix()

      this.cartList.forEach((item) => {
        // 只处理未支付的订单
        if (item.status == 0) {
          const endUnix = dayjs(item.created_at).add(30, 'minute').unix()
          const remain = endUnix - now

          if (remain <= 0) {
            // 倒计时结束
            this.$set(item, 'remainTimeStr', '已超时')
            // 可以在这里调取消订单接口
          } else {
            // 计算剩余时分秒
            const h = Math.floor(remain / 3600)
            const m = Math.floor((remain % 3600) / 60)
            const s = remain % 60
            const timeStr = [h, m, s]
              .map((v) => String(v).padStart(2, '0'))
              .join(':')

            // 🚀 使用 $set 确保视图每秒更新
            this.$set(item, 'remainTimeStr', timeStr)
          }
        }
      })
    },
    transformTime(time) {
      return dayjs(time).format('YYYY-MM-DD HH:mm:ss')
    },
    ShowmdPay(item){
      receive({templateId:item.id}).then(res=>{
        if(res.code == 200){
          this.$message.success('领取成功')
          this.getlist()
        }
      })
    },
    payMent() {
      this.$store.dispatch("fetchGetBalance")
      this.$store.dispatch("fetchGetCartCount")
      this.$store.dispatch("fetchGetOrderCount")
      this.getlist('keep')
      setTimeout(() => {
        this.ismdPay = false
      }, 500);
    },
    unPay(item) {
      cenclePay({
        orderId: item.id,
      }).then((res) => {
        this.$message.success(res.data)
        this.getlist('keep')
        this.$store.dispatch("fetchGetCartCount")
        this.$store.dispatch("fetchGetOrderCount")
      })
    },

    backPay(item){
      setOrderStatus({
        orderId: item.id,
        status:4
      }).then((res) => {
        this.$message.success(res.msg)
        this.getlist('keep')
        this.$store.dispatch("fetchGetCartCount")
        this.$store.dispatch("fetchGetOrderCount")
      })
    },

    getlist(sortBy) {
      getCoupon({...this.query,status:1}).then((result) => {
        this.cartList = result.data
        // 🚀 数据回来时，立刻先算一次倒计时，防止页面出现 00:00:00 的闪烁
        // this.updateCountdown()
      })
    },
    editCart(flag, item) {
      if (flag == 'minu') {
        if (item.quantity <= 1) {
          return
        }
        item.quantity--
      } else if (flag == 'add') {
        item.quantity++
      } else {
        item.checked = item.checked == '1' ? 0 : 1
      }
      this.$http
        .post('/users/cartEdit', {
          productId: item.productId,
          quantity: item.quantity,
          checked: item.checked,
        })
        .then((result) => {
          console.log(result)
        })
    },
    toggleCheckAll() {
      let flag = !this.checkedAllFlag
      this.cartList.forEach((item) => {
        item.checked = flag ? 1 : 0
      })
      this.$http.post('/users/editCheckAll', { checkAll: flag }).then((res) => {
        console.log(res)
      })
    },
    delCartConfirm(item) {
      this.productId = item.productId
      this.modalConfirm = true
    },
    cartDel() {
      this.$http
        .post('/users/cartDel', { productId: this.productId })
        .then((item) => {
          this.getlist('keep')
          this.modalConfirm = false
        })
    },
    checkout() {
      if (this.checkedCount > 0) {
        let carts = this.cartList.filter((item) => {
          return item.checked == 1
        })
        console.log(carts)
        this.$router.push({
          path: '/address',
          query: {
            carts: carts,
          },
        })
      } else {
        alert('购物车，必须有选中的商品！才能去结账')
      }
    },
  },
}
</script>
