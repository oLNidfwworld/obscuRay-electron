<template> 
    <footer @contextmenu="addProfile" class="h-[var(--layout-bottom-height)] fixed bottom-0 left-0 right-0">
        <div :inert="false" 
            class="p-4 border rounded text-gray-600 hover:text-white border-gray-700 hover:border-gray-500 text-center cursor-pointer transition">
            {{ t('addProfileHint') }}
        </div>
        <div class="mt-4 text-right">
            <p class="text-xs select-none flex justify-end space-x-2">
                <span>0 b/s ↓</span>
                <span>0 b/s ↑</span>
            </p>
        </div>
    </footer>
</template>

<script setup lang="ts">
import { t } from '@shared/config/i18n';

async function addProfile(){
    const result = await window.profiles.save(); 
    if ( !('error' in result) ) {
        window.profiles.refresh();
    }
}
</script>

<style scoped>
footer{
    padding: 0 20px;
}
</style>