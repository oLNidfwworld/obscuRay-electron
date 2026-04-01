import { createRouter, createWebHashHistory } from "vue-router"  

const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        {  
            path: '/', 
            component: () => import('../../pages/HomePage.vue')  
        }
    ]
})

export default router