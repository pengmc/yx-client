<style scoped>
.amount{
 display: flex;
 justify-content: flex-end;
 width: 100%;
 margin-top: 60px;
 padding-right: 50px;
 font-weight: bold;
 font-size: 16px;
}
/* .cart-item-list .cart-tab-2 {
    padding: 0;
    height: 60px;
    line-height: 120px;
} */
</style>
<template>
  <div>
      <nav-bread><a @click="$router.push('/order')">我的订单</a><span>订单详情</span></nav-bread>
        <div class="container">
        <div class="cart">

            <div class="item-list-wrap">
                <div class="cart-item">
                    <div class="cart-item-head">
                        <ul>
                            <!-- <li>订单编号</li> -->
                            <li>图片</li>
                            <li>名称</li>
                            <li>金额</li>
                            <li>优惠</li>
                            <li>数量</li>

                        </ul>
                    </div>
                    <ul class="cart-item-list" v-if="cartList[0]">
                        <li v-for="(item,index) in cartList" :key="index">
                            <!-- <div class="cart-tab-2">
                                <div class="item-price">{{item.order_no}}</div>
                            </div> -->
                            <div class="cart-tab-2">
                                <img width="100" :src="item.goods_image" />
                            </div>
                             <div class="cart-tab-2">
                                <div class="item-price">{{item.goods_name}}</div>
                            </div>
                            
                            <div class="cart-tab-2">
                                <div class="item-price">{{item.price}}</div>
                            </div>

                            <div class="cart-tab-2">
                                <div class="item-price">
                                {{item.discount}}
                                </div>
                            </div>
                            
                            
                             <div class="cart-tab-2">
                                <div class="item-price">{{item.quantity}}</div>
                            </div>
                            
                            <!-- <div class="cart-tab-5">
                                <div class="cart-item-opration">
                                    <a href="javascript:;" class="item-edit-btn" @click="delCartConfirm(item)">
                                        <svg class="icon icon-del">
                    <use xlink:href="#icon-del"></use>
                  </svg>
                                    </a>
                                </div>
                            </div> -->
                        </li>
                    </ul>

                    
                </div>

                

                 

                 
            </div>

            <div class="amount" >
                        <span style="margin-left:20px">
                        收件人： {{ location.receiver_name }}
                        </span>

                        <span style="margin-left:20px">
                        电话： {{ location.receiver_phone }}
                        </span>

                        <span style="margin-left:20px">
                        地址： {{ location.receiver_address }}
                        </span>


                        <span style="margin-left:20px">
                        总金额： {{Amount()}}
                        </span>

                        <span style="margin-left:20px">
                        总数： {{ Acount() }}
                        </span>

                        <span style="margin-left:20px" v-if="location.pay_time ">
                        付款时间： {{ location.pay_time }}
                        </span>
                 </div>
           
        </div>
    </div>
    <nav-footer/>
    <modal :mdShow="modalConfirm">
        <div slot="message">
            你确定要删除这个商品吗？
        </div>
        <div slot="btnGroup">
            <a href="javascript:;" class="btn btn--m" @click="cartDel"> 确定</a>
            <a href="javascript:;" class="btn btn--m" @click="modalConfirm = false"> 关闭</a>
        </div>
    </modal>
  </div>
</template>
<script>
    import NavHeader from '@/components/Header'
    import NavFooter from '@/components/Footer'
    import NavBread from '@/components/NavBread'
    import Modal from '@/components/Modal'
    import { getOrders,goodsPay,getOrdersItem } from '../api/goods'

    export default {
        data(){
            return{
                cartList:[],
                modalConfirm:false,
                productId:'',
                location:{}
            }
        },
        computed:{
          
            // 购物车被选中的数量
            checkedCount(){
                var i = 0;
                this.cartList.forEach(item=>{
                    if(item.checked == '1') i++;
                })
                return i;
            },
            // 判断是否全选
            checkedAllFlag(){
                // 当前选中的商品  和 购物车里面的所有商品对比
                return this.checkedCount == this.cartList.length;
            },
            totalPrice(){
                let money = 0;
                this.cartList.forEach(item=>{
                    if(item.checked == '1'){
                        money += item.price * item.quantity
                    }
                })
                return money;
            }
        },
        components:{
            NavHeader,
            NavFooter,
            NavBread,
            Modal
        },
        mounted(){
            this.location = this.$route.query
            this.getlist()
        },
        methods:{
           Amount(){
            let mount= 0
             this.cartList.map(item=>{
              if(item.price){
               mount += Number(item.price)
              }
            })
            return mount
           },
           Acount(){
            let count= 0
             this.cartList.map(item=>{
              if(item.quantity){
               count += item.quantity
              }
            })
            return count
           },
            getlist(){
                getOrdersItem({
                 orderId:this.$route.query.id
                }).then(result=>{
                    this.cartList = result.data
                    console.log(result);
                })
            },
            editCart(flag,item){
                if(flag == 'minu'){
                    if(item.quantity <= 1){
                        return;
                    }
                    item.quantity --;
                }else if(flag == 'add'){
                    item.quantity ++;
                }else{
                    item.checked = item.checked == '1' ? 0 : 1; 
                }
                this.$http.post('/users/cartEdit',{
                    productId:item.productId,
                    quantity:item.quantity,
                    checked:item.checked
                }).then(result=>{
                    console.log(result);
                })

            },
            toggleCheckAll(){
                let flag = !this.checkedAllFlag;

                this.cartList.forEach(item=>{
                    item.checked = flag ? 1 : 0;
                })
                // this.$http.post('/users/editCheckAll',{checkAll:item.checked}).then(res=>{
                //     console.log(res);
                // })
            },
            delCartConfirm(item){
                this.productId = item.productId;
                this.modalConfirm = true;
            },
            cartDel(){
                this.$http.post('/users/cartDel',{productId:this.productId}).then(item=>{
                    this.getCartList()
                    this.modalConfirm = false;
                    // alert('商品删除成功')
                })
            },
            checkout(){
                if(this.checkedCount > 0){
                    let carts = this.cartList.filter(item=>{
                       return item.checked == 1
                    })
            //          "items": [{"goodsId": 1,"goodsName": "huawei","price": 5999,"num": 1},
            //   {"goodsId": 2,"goodsName": "iphone","price": 5999,"num": 1}]
                    console.log(carts);
                    this.$router.push({
                        path:'/address',
                        query:{
                            carts:carts
                        }
                    })
                }else{
                    alert('购物车，必须有选中的商品！才能去结账')
                }
            }
        }
    }
</script>