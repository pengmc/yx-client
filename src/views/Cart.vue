<style scoped>
.xiaoji{
 display: flex;
 justify-content: flex-end;
  flex-wrap: wrap;
  padding: 10px;
  border: 1px gray solid;

}
.xiaoji-item{
  margin: 5px;
  display: flex;
  justify-content: space-between;
}

.xiaoji-item div{
  min-width: 130px;
}
</style>
<template>
  <div>
    <nav-bread>
      <span>购物车</span>
    </nav-bread>
    <div class="container">
      <div class="cart">
        <div class="item-list-wrap">
          <div class="cart-item">
            <div class="cart-item-head">
              <ul>
                <li></li>
                <li>名称</li>
                <li>价格</li>
                <li>数量</li>
                <li>操作</li>
              </ul>
            </div>
            <ul class="cart-item-list" v-if="cartList[0]">
              <li v-for="(item,index) in cartList" style="cursor:pointer" :key="index" @click="fetcheditCart('is_check',item)">
                <div class="cart-tab-1">
                  <div class="cart-item-check">
                    <a href="javascipt:;" class="checkbox-btn item-check-btn" v-bind:class="{'check':item.is_check=='1'}">
                      <svg class="icon icon-ok">
                        <use xlink:href="#icon-ok" />
                      </svg>
                    </a>
                  </div>
                  <div class="cart-item-pic">
                    <img :src="item.goods_image" />
                  </div>
                </div>
                <div class="cart-tab-2">
                  <div class="item-name">{{item.goods_name}}</div>
                </div>
                <div class="cart-tab-2">
                  <div class="item-price">{{item.price}}</div>
                </div>
                <div class="cart-tab-3" @click.stop>
                  <div class="item-quantity">
                    <div class="select-self select-self-open">
                      <div class="select-self-area">
                        <a class="input-sub" @click="fetcheditCart('minu',item)">-</a>
                        <span class="select-ipt">{{item.quantity}}</span>
                        <a class="input-add" @click="fetcheditCart('add',item)">+</a>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="cart-tab-5" @click.stop>
                  <div class="cart-item-opration">
                    <button style="width:100px" class="item-edit-btn" @click="delCartConfirm(item)">删除</button>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div class="cart-foot-wrap">
          <div class="cart-foot-inner">
            <div class="cart-foot-l">
              <div class="item-all-check">
                <a href="javascipt:;" @click="toggleCheckAll">
                  <span class="checkbox-btn item-check-btn" :class="{'check':checkedAllFlag}">
                    <svg class="icon icon-ok">
                      <use xlink:href="#icon-ok" />
                    </svg>
                  </span>
                  <span>全选</span>
                </a>
              </div>
            </div>
            <div class="cart-foot-r">
              <div  class="item-total">
                优惠额:
                {{couponDiscountYuan}}
              </div>

              <div class="item-total">
                总金额:
                <span class="total-price">{{totalPrice}}</span>
              </div>
              
              <div class="btn-wrap">
                <a class="btn btn--red" @click="checkout">结算</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <nav-footer />
    <modal :mdShow="modalConfirm">
      <div slot="message">你确定要删除这个商品吗？</div>
      <div slot="btnGroup">
        <a href="javascript:;" class="btn btn--m" @click="cartDel()">确定</a>
        <a href="javascript:;" class="btn btn--m" @click="modalConfirm = false">关闭</a>
      </div>
    </modal>

    <modal :mdShow="addressMd" @close='addressMd = false'>
      <div slot="message">
        <el-form label-width="100px" class="demo-ruleForm">
            <el-form-item label='收件人姓名:'>
                <el-input type="text" v-model="ruleForm.name"></el-input>
            </el-form-item>
            <el-form-item label='收件人电话:'>
                <el-input type="text" v-model="ruleForm.phone"></el-input>
            </el-form-item>
            <el-form-item label='收件人地址:'>
                <el-input type="text" v-model="ruleForm.address"></el-input>
            </el-form-item>
            <el-form-item label='优惠券:'>
              <el-select @change="fetchPreview(ruleForm.userCouponId)" v-model="ruleForm.userCouponId" placeholder="请选择">
                <el-option
                  v-for="item in options"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value">
                </el-option>
              </el-select>
                <!-- <el-input type="text" v-model="ruleForm.userCouponId"></el-input> -->
            </el-form-item>
            <!-- <el-form-item label="即时配送" >
                    <el-switch v-model="ruleForm.delivery"></el-switch>
            </el-form-item> -->
        </el-form>

        <div class="xiaoji">
          <div class="xiaoji-item">
            <div>
              名称：
            </div>
            <div>
              原价：
            </div>
            <div>
              优惠额：
            </div>
            <!-- <div>
              付款额：
            </div> -->
          </div>
          <div class="xiaoji-item" v-for="item,index in items" :key="index">
            <div>
              {{item.name}}
            </div>
            <div>
              {{item.priceYuan}}
            </div>
            <div>
              {{item.discountYuan}}
            </div>
            <!-- <div>
               {{item.payYuan}}
            </div> -->
          </div>
            
          </div>
        

        <el-form label-width='100px' style="margin-top:20px" :inline="true">
            <el-form-item label='总优惠:'>
                <div style="color:grey;font-weight:bold;font-size:30px;text-align:left;color:orange">¥{{couponDiscountYuan}}</div>
            </el-form-item>
            <el-form-item label='总计:'>
                <div style="color:grey;font-weight:bold;font-size:30px;text-align:left">¥{{totalPrice}}</div>
            </el-form-item>
        </el-form>
      </div>
      <div slot="btnGroup">
        <a href="javascript:;" class="btn btn--m" @click="addressMd = false">取消</a>
        <a href="javascript:;" style="background:orange;color:white" class="btn btn--m" @click="pay()"> 生成订单</a>
      </div>
    </modal>
  </div>
</template>
<script>
import NavHeader from '@/components/Header'
import NavFooter from '@/components/Footer'
import NavBread from '@/components/NavBread'
import Modal from '@/components/Modal'
import { login, getCartList, deleteCart, editcart,editAll,getOrderToken } from '../api/user'
import {goodsBuy,cartDelets} from '../api/goods'
import { preview,getCoupon } from '../adminApi/order'


export default {
  data() {
    return {
      cartList: [],
      options: [{
        }],
        items:[],
      modalConfirm: false,
      productId: '',
      addressMd:false,
      requestToken:'',
      couponDiscountYuan:'',
      ruleForm:{
        name:'xxx',
        address:'xxx-xx-xx-xx',
        phone:17262882212,
        delivery:false,
        userCouponId:''
      },
      totalPrice:0
    }
  },
  computed: {
    // 购物车被选中的数量
    checkedCount() {
      var i = 0
      this.cartList.forEach((item) => {
        if (item.is_check == '1') i++
      })
      return i
    },
    // 判断是否全选
    checkedAllFlag() {
      // 当前选中的商品  和 购物车里面的所有商品对比
      return this.checkedCount == this.cartList.length
    },
    

    totalList() {
      return this.cartList.filter((item) => {
        if (item.is_check == '1') {
          return item
        }
      })
    },
  },
  components: {
    NavHeader,
    NavFooter,
    NavBread,
    Modal,
  },
  mounted() {
    this.getlist()
    this.fetchCoupon()
  },
  methods: {
    fetchCoupon(){
      getCoupon().then(res=>{
        this.options = res.data.map(item=>{
          return {
            label:item.name,
            value:item.id
          }
        })

      })
    },
    fetchPreview(userCouponId = ''){
      let items = this.totalList.map(item=>{
         return { "skuId": item.skuId, "spuId": 1, "price": item.price, "quantity": item.quantity,name:item.goods_name }
      })
      if(!items[0]) return
      preview({
        items,
        userCouponId
      }).then(res=>{
        let msg = res.data.couponUnavailableReason
        if(msg){
          this.$message.error(msg)
        }
        this.totalPrice = res.data.payYuan
        this.couponDiscountYuan = res.data.couponDiscountYuan
        this.items = res.data.items
        this.ruleForm.userCouponId = res.data.selectedCouponId

      })
    },
    getlist() {
       getCartList().then((result) => {
        this.cartList = result.data
        this.fetchPreview()
        console.log(result)
      })
    },
    fetcheditCart(flag, item) {
      if (flag == 'minu') {
        if (item.quantity <= 1) {
          return
        }
        item.quantity--
      } else if (flag == 'add') {
        item.quantity++
      } else {
        item.is_check = item.is_check == '1' ? 0 : 1
      }
      this.fetchPreview()
      editcart({
        isCheck: item.is_check,
        quantity: item.quantity,
        id: item.id,
      })
      // this.$http.post('/users/cartEdit',{
      //     productId:item.productId,
      //     quantity:item.quantity,
      //     is_check:item.is_check
      // }).then(result=>{
      //     console.log(result);
      // })
    },
    toggleCheckAll() {
      let flag = !this.checkedAllFlag

      this.cartList.forEach((item) => {
        item.is_check = flag ? 1 : 0
      })
      let editList = this.cartList.map((item=>{
       return {
            is_check: item.is_check,
            id: item.id,
        }
      }))
      this.fetchPreview()

      editAll({items:editList}).then(res=>{})
      
      // this.$http.post('/users/editCheckAll',{checkAll:item.is_check}).then(res=>{
      //     console.log(res);
      // })
    },
    delCartConfirm(item) {
      console.log(item)
      this.productId = item.id
      this.modalConfirm = true
    },
    cartDel() {
      deleteCart({
        id: this.productId,
      }).then((res) => {
        this.$message.success(res.msg)
        this.getlist()
        this.modalConfirm = false
        this.$store.dispatch('fetchGetCartCount')
      })
      // this.$http.post('/users/cartDel',{productId:this.productId}).then(item=>{
      //     this.modalConfirm = false;
      //     // alert('商品删除成功')
      // })
    },
    checkout() {
      if (this.checkedCount > 0) {
        this.addressMd = true
         getOrderToken().then(res=>{
          this.requestToken = res.data.token
         })
        this.fetchPreview()


      } else {
        this.$message.error('🛒购物车空空如也')
      }
    },
    pay(){
        let carts = this.cartList.filter(item=>item.is_check != '0').map((item) => {
          return {
            id: item.id,
            skuId: item.skuId,
            goodsName: item.goods_name,
            price: item.price,
            num: item.quantity,
          }
        })
        let data = {
          receiver_address: this.ruleForm.address,
          receiver_name: this.ruleForm.name,
          receiver_phone: this.ruleForm.phone,
          items: carts,
          requestToken:this.requestToken
        }
          let cartIds = carts.filter(item=>item.id != '').map(item=>item.id)

              goodsBuy(data).then((res) => {
                let orderId = res.data.orderId
                this.$store.dispatch('fetchGetOrderCount')
                cartDelets({
                  ids: cartIds,
                }).then((res) => {
                  this.$store.dispatch('fetchGetCartCount')
                  setTimeout(() => {
                      this.$router.push({
                      path: '/order',
                      query: { orderId },
                      })
                  }, 500);
                })
              })

        
       
    }
  },
}
</script>