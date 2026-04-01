<template>
    <header class="titlebar fixed top-0 left-0 right-0 flex justify-between items-center bg-heading-color">
        <div class="w-fit flex gap-2 items-center ml-2">
            <img class="w-[16px] h-[16px] mt-2 mb-2" :src="appIcon" />
            <label class="text-[14px]">ObscuRay</label>
        </div>
        <div class="controls flex items-center mr-1">
            <button @click="windowMinimize" class="pr-1 text-base-color hover:text-gray-300">
                <Minus :size="18" />
            </button>
            <button @click="windowClose" class="p-2 text-base-color hover:text-red-600">
                <X :size="18" />
            </button>
        </div>
    </header>
</template>
<script setup lang="ts">
import { Minus, X } from "lucide-vue-next";
import appIcon from "/appicon3.png";
import { windowMinimize, windowClose } from ".";
</script>
<style scoped>
.titlebar {  
  height: var(--layout-titlebar-height);
  -webkit-app-region: drag;
}

.controls button {
  -webkit-app-region: no-drag;
}
</style>