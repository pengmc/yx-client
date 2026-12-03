import Vue from 'vue';
import Router from 'vue-router';
import HelloWorld from '@/components/HelloWorld';
import GoodsList from '@/views/GoodsList';
import Layout from '@/views/index';

import Cart from '@/views/Cart';
import Order from '@/views/Order';
import OrderItem from '@/views/OrderItem';


import Address from '@/views/Address';
import OrderConfirm from '@/views/OrderConfirm';
import orderSuccess from '@/views/OrderSuccess';
import couponCenter from '@/views/couponCenter';

Vue.use(Router);

export default new Router({
    routes: [{
        path: '/',
        name: 'Hello',
        component: Layout,
        redirect:'/GoodsList',
        children: [
            {
                path: '/GoodsList',
                name: 'GoodsList',
                component: GoodsList,
            },
            
            {
                path: '/couponCenter',
                name: 'couponCenter',
                component: couponCenter,
            },
            {
                path: '/cart',
                name: 'cart',
                component: Cart,
            },
            {
                path: '/order',
                name: 'order',
                component: Order,
            },
            {
                path: '/orderItem',
                name: 'orderItem',
                component: OrderItem,
            },

            {
                path: '/address',
                name: 'address',
                component: Address,
            },
            {
                path: '/orderconfirm',
                name: 'OrderConfirm',
                component: OrderConfirm,
            },
            {
                path: '/ordersuccess',
                name: 'orderSuccess',
                component: orderSuccess,
            },
        ]
    },

    ],
});