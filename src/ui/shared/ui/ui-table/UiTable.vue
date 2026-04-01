<template>
    <table>
        <slot/>
    </table>
</template>  

<style >
@reference "@shared/styles/main.css";
table {
    @apply border border-gray-600 mb-4 rounded overflow-hidden flex flex-col;
}
table thead tr th {
    @apply font-semibold select-none ;
} 
  table thead tr {
    @apply bg-heading-color;
  } 
table th {
    display: block;
    width: 100%;
} 
table th, table td { 
    @apply text-center;
} 
table tr {
    @apply grid grid-cols-4 py-1;
}
table tbody tr {
    @apply hover:bg-gray-900 border-gray-600 items-center transition relative;
}
</style>