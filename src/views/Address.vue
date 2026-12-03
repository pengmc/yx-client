<template>
    <div>
      <nav-bread><span>收货地址</span></nav-bread>
        <div class="checkout-page">
  <div class="container">
    <div class="checkout-addr">
      <div class="page-title-normal">
        <h2 class="page-title-h2"><span>check out</span></h2>
      </div>
      <!-- process step -->
      <div class="check-step">
        <ul>
          <li class="cur"><span>Confirm</span> address</li>
          <li><span>View your</span> order</li>
          <li><span>Make</span> payment</li>
          <li><span>Order</span> confirmation</li>
        </ul>
      </div>

      <!-- address list -->
      <div class="page-title-normal checkout-title">
        <h2><span>Shipping address</span></h2>
      </div>
      <div class="addr-list-wrap">
        <div class="addr-list">
          <ul>
            <li v-for="(item,index) in addressList" :key="index" :class="{'check':checkIndex == index}" @click="checkIndex = index;selectAddressId = item.addressId">
              <dl>
                <dt>{{item.userName}}</dt>
                <dd class="address">{{item.streetName}}</dd>
                <dd class="tel">{{item.tel}}</dd>
              </dl>
              <div class="addr-opration addr-del">
                <a href="javascript:;" class="addr-del-btn">
                  <svg class="icon icon-del"><use xlink:href="#icon-del"></use></svg>
                </a>
              </div>
              <div class="addr-opration addr-set-default">
                <a href="javascript:;" class="addr-set-default-btn" v-if="!item.isDefault" @click="setDefault(item.addressId)"><i>设置默认地址</i></a>
              </div>
              <div class="addr-opration addr-default" v-if="item.isDefault">默认地址</div>
            </li>
            <li class="addr-new">
              <div class="add-new-inner">
                <i class="icon-add">
                  <svg class="icon icon-add"><use xlink:href="#icon-add"></use></svg>
                </i>
                <p>Add new address</p>
              </div>
            </li>
          </ul>
        </div>

        <div class="shipping-addr-more">
          <a class="addr-more-btn up-down-btn" href="javascript:;">
            more
            <i class="i-up-down">
              <i class="i-up-down-l"></i>
              <i class="i-up-down-r"></i>
            </i>
          </a>
        </div>
      </div>

      <!-- shipping method-->
      <div class="page-title-normal checkout-title">
        <h2><span>Shipping method</span></h2>
      </div>
      <div class="lemall-msg-info hidden">
        <span>The region you selected is not within our delivery area. Please select another shipping address within our delivery areas.</span>
      </div>
      <div class="shipping-method-wrap">
        <div class="shipping-method">
          <ul>
            <li class="check">
              <div class="name">Standard shipping</div>
              <div class="price">Free</div>
              <div class="shipping-tips">
                <p>Once shipped，Order should arrive in the destination in 1-7 business days</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div class="next-btn-wrap">
        <!-- <router-link class="btn btn--m btn--red" :to="{path:'orderConfirm',query:{'addressId':selectAddressId}}">下一步</router-link> -->
        <a class="btn btn--m btn--red" @click="toNext()">下一步</a>
      </div>
    </div>
  </div>
</div>
<nav-footer/>
    </div>
</template>
<script>
    import NavHeader from '@/components/Header'
    import NavFooter from '@/components/Footer'
    import NavBread from '@/components/NavBread'
    import { goodsBuy,cartDelets } from '../api/goods'

    export default {
        components:{
            NavHeader,
            NavFooter,
            NavBread
        },
        data(){
            return{
                addressList:'',
                checkIndex:'',
                selectAddressId:''
            }
        },
        created(){
            this.getAddressList()
        },
        methods:{
          toNext(){
            //  "items": [{"goodsId": 1,"goodsName": "huawei","price": 5999,"num": 1},
            //   {"goodsId": 2,"goodsName": "iphone","price": 5999,"num": 1}]
            let carts = this.$route.query.carts.map(item=>{
                return {
                  id:item.id,
                  goodsId:item.goods_id,
                  goodsName:item.goods_name,
                  price:item.price,
                  num:item.quantity,
                }
            }) 
            console.log(carts,1231231);
            
            let data = {
            "num": "1",
            "order_no": "1",
            "user_id": "1",
            "total_amount": "1",
            "status": "1",
            "store": "1",
            "receiver_address": "1",
            "receiver_name": "1",
            "receiver_phone": "1",
              items:carts
          }
          let cartIds = carts.filter(item=>item.id != '').map(item=>item.id)
            goodsBuy(data).then( res=>{
              console.log(res.data.orderId,'res.data.orderId');
              let orderId = res.data.orderId
               cartDelets({
                ids:cartIds
              }).then(res=>{

                this.$router.push({
                  path:'/orderConfirm',
                  query:{orderId}
                })
              })
              
              
              
            })
          },
            getAddressList(){
                this.$http.get('/users/addressList').then(res=>{
                    this.addressList = res.data.result;
                })
            },
            setDefault(addressId){
              this.$http.post('/users/setDefault',{
                addressId:addressId
              }).then(res=>{
                if(res.data.status == '0'){
                  this.getAddressList();
                }
              })
            }
        }
    }
</script>