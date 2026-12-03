<style scoped>
.info_content{
    /* display: flex; */
    /* justify-content: flex-start;
    flex-wrap: wrap; */
    /* width: 300px; */
    padding-top: 20px;
    padding-bottom: 20px;
    margin-left: 50%;
    transform: translateX(-50%);
}
.info_content .con{
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 40px;
}
.info_content div span{
    width: 100px;
    font-weight: bold;
    flex-shrink: 0; 
    /* text-align: left; */
}
.tags{
    display: flex;
    flex-wrap: wrap;
}

.tags div{
    margin-top: 10px;
}

.info_content div .item{
    border: grey 1px solid;
    border-radius: 10px;
    width: 100px;
    cursor: pointer;
    margin-right: 20px;
    flex-shrink: 0; 
}

.info_content div .active{
    border-color: #d63230;
    color: #d63230;
}
.accessory-list{
    /* padding: 50px; */
}
</style>
<style>
.avatar-uploader .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  .avatar-uploader .el-upload:hover {
    border-color: #409EFF;
  }
  .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 150px;
    height: 150px;
    line-height: 150px;
     display: flex !important;
    justify-content: center !important;
    align-items: center !important;
  }


  .avatar {
    width: 150px;
    height: 150px;
    display: block;
  }
</style>
<template>
  <div>
    <nav-bread>商品列表</nav-bread>
    <div class="accessory-result-page accessory-page">
        <div class="container">
            <div class="filter-nav">
                <!-- <span class="sortby">Sort by:</span>
                <a href="javascript:void(0)" class="default cur">Default</a>
                <a href="javascript:void(0)" class="price" @click="sortGoods">价格121 <svg class="icon icon-arrow-short"><use xlink:href="#icon-arrow-short"></use></svg></a>
                <a href="javascript:void(0)" class="filterby stopPop">Filter by</a> -->
                <!-- <a class="sortby" href="javascript:void(0)" @click="showAdd()">添加库存</a> -->

            </div>
            <div class="accessory-result">
                <!-- filter -->
                <div class="filter stopPop" id="filter">
                    <dl class="filter-price">
                        <dt>Price:</dt>
                        <dd><a href="javascript:void(0)" :class="{'cur':priceChecked == 'all'}"  @click="setPriceFilter('all')">All</a></dd>
                        <dd v-for="(item,index) in priceFilter" :key="index" class="cur">
                            <a @click="setPriceFilter(item,index)" :class="{'cur': priceChecked == index}" href="javascript:void(0)">{{item.startPrice}} - {{item.endPrice}}</a>
                        </dd>
                    </dl>
                </div>

                <!-- search result accessories list -->
                <div class="accessory-list-wrap">
                    <div class="accessory-list col-4">
                        <ul>
                            <li v-for="(item,index) in goods" :key="index" @click="openCart(item)">
                                <div class="pic">
                                    <a href="#"><img :src="item.img" alt=""></a>
                                </div>
                                <div class="main">
                                    <div class="name">{{item.name}}</div>
                                    <!-- <div class="btn-area">
                                        <a href="javascript:;" class="btn btn--m" @click.stop="mdDelete = true;deleteId = item.id">删除</a>
                                    </div> -->
                                </div>
                            </li>
                            <div v-infinite-scroll="loadMore" infinite-scroll-disabled="busy" infinite-scroll-distance="10">
                            ...
                            </div>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <NavFooter/>
    <!-- 在未登录的情况下 -->

    <!-- 在登录的情况下 -->
    <modal title="商品详情"  :mdShow="mdShowCart" @close="mdShowCart = $event">
        <div slot="message">
             <img width="250" :src="GoodsInfo.img" alt="">
           <div class="info_content">
            <div class="con"> <span> 名称：</span>{{GoodsInfo.name}}</div>
            <div class="con" v-if="GoodsInfo.skus"> <span>库存：</span>{{GoodsInfo.skus[active].stock}}</div>
            <div class="con" v-if="GoodsInfo.skus"> <span>单价：</span>{{GoodsInfo.skus[active].price}}</div>
            <div class="con">
                <span>数量：</span>
                <el-input-number  size="mini" @change="handleChange" v-model="quantity" controls-position="right" ></el-input-number> 
            </div>
            <div class="con"  v-if="GoodsInfo.skus">
                <span>版本：</span>
                <div class="tags">
                    <div @click="active = index" :class="active==index?'active':''" class="item" v-for="item,index in GoodsInfo.skus" :key="index">
                        {{item.sku_name}}
                    </div>
                </div>
            </div>

            

            <!-- <div>
                内存：
            </div>

            <div>
                颜色：
            </div> -->

            
            <!-- <div class="con"> <span>价格：</span>{{GoodsInfo.price * quantity }}</div> -->

            
           </div>
        </div>
        <div slot="btnGroup">
            <a href="javascript:;" class="btn  btn--m" @click="addCart()">加入购物车</a>
            <router-link class="btn  btn--m" to="/cart" >
                <div style="position:relative;">
                    查看购物车 <span v-if="$store.state.cartCount" class="badge-dot">{{$store.state.cartCount}}</span>
                </div>
            </router-link>
        </div>
    </modal>

    <modal title="商品添加" :mdShow="addGoodsShow" @close="addGoodsShow = $event">
        <div slot="message">
           <div class="info_content">
            <div class="con"> <span> 图片：</span>
            <el-upload
                class="avatar-uploader"
                :action="'/api/upload/image'"
                :show-file-list="false"
                name="file"
                :on-success="handleAvatarSuccess"
                :headers="uploadHeaders"
                :before-upload="beforeAvatarUpload">
                <img v-if="goodsRow.img" :src="goodsRow.img" class="avatar">
                <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                </el-upload>
                <!-- <el-input  size="mini" @change="handleChange" v-model="quantity" controls-position="right" ></el-input>  -->
            </div>
            <div class="con"> <span> 名称：</span>
                <el-input  size="mini" @change="handleChange" v-model="goodsRow.name" controls-position="right" ></el-input> 
            </div>
            <div class="con"> <span>单价：</span>
                <el-input  size="mini" @change="handleChange" v-model="goodsRow.price" controls-position="right" ></el-input> 
            </div>
            <div class="con"> <span>库存：</span>
                <el-input-number  size="mini" @change="handleChange" v-model="goodsRow.stock" controls-position="right" ></el-input-number> 
            </div>

            <!-- <div class="con"> <span>价格：</span>{{GoodsInfo.price * quantity }}</div> -->

            
           </div>
        </div>
        <div slot="btnGroup">
            <a href="javascript:;" class="btn  btn--m" @click="addGoods()">添加</a>
        </div>
    </modal>

    <modal title="删除"  :mdShow="mdDelete" @close="mdShowCart = $event">
        <div slot="message">
          你确定要删除商品吗
        </div>
        <div slot="btnGroup">
            <a href="javascript:;" class="btn  btn--m" @click="fetchDeleteGoods()">确认</a>
            <a href="javascript:;" class="btn  btn--m" @click="mdDelete=false">取消</a>
        </div>
    </modal>

  </div>
</template>

<script>
    import NavFooter from '@/components/Footer'
    import NavBread from '@/components/NavBread'
    import Modal from '@/components/Modal'
    import axios from 'axios'
    import {goods,goodsBuy,AddGoods,deleteGoods,goodsDetail} from '../api/goods'
    import {userAddCart} from '../api/user'
    import {Upload} from '../api/upload'
    
    // import '../../static/css/base.css'
    // import '../../static/css/product.css'
    export default{
        components:{
            NavFooter,
            NavBread,
            Modal
        },
        data(){
            return {
                active:0,
                GoodsInfo:{
                },
                mdDelete:false,
                imageUrl:'',
                deleteId:0,
                quantity:1,
                goods:{},
                goodsRow:{
                    img:'',
                    name:'',
                    price:'9999',
                    stock:10
                },
                sortFlag:true,
                priceChecked:'all',
                data: [],
                busy: true,
                page:1,
                pageSize:8,
                mdShowCart:false,
                mdShow:false,
                query:{},
                addGoodsShow:false,
                priceFilter:[
                    {
                        startPrice:'0',
                        endPrice:'5000'
                    },
                    {
                        startPrice:'5000',
                        endPrice:'10000'
                    },
                    {
                        startPrice:'10000',
                        endPrice:'15000'
                    },
                    {
                        startPrice:'15000',
                        endPrice:'20000'
                    }
                ]
            }
        },
        created(){
            this.getGoodsList();
        },
        computed:{
            uploadHeaders() {
                return {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                    // 'Content-Type': 'multipart/form-data' // 其实在最新版 Axios 里，这行删掉也能跑
                };
            },
        },
        methods:{
            fetchDeleteGoods(){
                deleteGoods({id:this.deleteId}).then(res=>{
                    this.$message.success(res.msg)
                    this.getGoodsList()
                    this.mdDelete = false
                })
            },
            showAdd(){
                this.addGoodsShow = true
                this.goodsRow = {
                    img:'',
                    name:'',
                    price:'9999',
                    stock:10
                }
            },
            handleAvatarSuccess(res){
                console.log(res,123131);
                this.goodsRow.img = "/api"+ res.data.url
            },
            beforeAvatarUpload(file){
                // Upload(file).then(res=>{
                //     console.log(res);
                // })
            },
            
            handleChange(value) {
                console.log(value);
            },
            getGoodsList(flag){
                let sort = this.sortFlag ? 1 : -1;
                let param = this.query
                goods(param).then(res=>{
                    console.log(res,1111);
                        // 多次加载数据
                        this.goods = res.data
                   
                })
            },
            sortGoods(){
                this.sortFlag = !this.sortFlag;
                this.getGoodsList();
            },
            setPriceFilter(item,index){
                this.priceChecked = index;

                if(item != 'all'){
                    this.query.min = item.startPrice;
                    this.query.max = item.endPrice;
                }else{
                    this.query.min = ''
                    this.query.max = ''
                }
                this.getGoodsList();
            },
            loadMore: function() {
                this.busy = true;
                // 多次加载数据
                setTimeout(() => {
                    this.page ++;
                    this.getGoodsList(true);
                }, 1000);
            },
            openCart(item){
                this.mdShowCart = true;
                goodsDetail(item.id).then(res=>{
                    this.GoodsInfo = res.data
                    this.quantity = 1
                })
                
            },
            addCart(){
                // this.mdShowCart = false
                userAddCart({skuId:this.GoodsInfo.skus[this.active].id,quantity:this.quantity}).then(res=>{
                    if(res.code == 200){
                        this.$message.success(res.msg)
                    }
                    this.getGoodsList();
                    this.$store.dispatch('fetchGetCartCount')
                   
                })
            },
            addGoods(){
                AddGoods({itemsData:[this.goodsRow]}).then(res=>{
                    if(res.code == 200){
                        this.$message.success(res.msg)
                        this.addGoodsShow = false
                    }
                    this.getGoodsList();
                })
            }
        }
    }
</script>
