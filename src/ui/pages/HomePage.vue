<template>
    <UiTable>
        <thead>
            <tr>
                <th width="10%">ID</th>
                <th width="30%">{{ $t('profileName') }}</th>
                <th width="40%">{{ $t('status') }}</th>
                <th width="20%">{{ $t('actions') }}</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="profile in (profiles ?? [])" :key="profile.id">
                <td>{{ profile.id }}</td>
                <td>{{ profile.name }}</td>
                <td>
                    {{ profile.isActive ? $t('active') : $t('inactive') }}
                </td>
                <td>
                    <button class="px-6 py-1.5 rounded items-center gap-1"
                        :class="profile.isActive ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-500 hover:bg-blue-600'">
                        <SquarePause v-if="profile.isActive" :size="20" />
                        <SquarePlay v-else :size="20" />
                    </button>
                </td>
            </tr>
        </tbody>
    </UiTable>
</template>

<script setup lang="ts">
import { useBaseTransportWithRefreshChannel } from '@shared/lib/transport';
import { UiTable } from '@shared/ui/ui-table'; 

import { SquarePause, SquarePlay } from 'lucide-vue-next' 

const { data: profiles } = useBaseTransportWithRefreshChannel(window.profiles); 
</script>
