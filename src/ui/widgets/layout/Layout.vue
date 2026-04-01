<template>
    <div class="app-layout">
        <AppHeader/>
        <main class="app-main">
            <slot/>
        </main>
        <AppFooter/>
    </div>
</template>
<script setup lang="ts">
import AppHeader from './AppHeader.vue'; 
import AppFooter from './AppFooter.vue';    
</script>
<style scoped>
.app-layout{
    @apply flex flex-col h-screen gap-[20px];
}
.app-main{
    @apply mb-(--layout-bottom-height);
    height: calc(100vh - var(--layout-titlebar-height) - var(--layout-bottom-height));
    overflow-x: auto;
    overflow-y: auto;
    margin-top: calc(var(--layout-titlebar-height) + 20px);
    padding: 0 20px;
}
</style>