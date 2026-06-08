<template>
    <header class="bg-gray-800 text-white p-4">
        <div class="container mx-auto flex justify-between items-center">
        <NuxtLink to="/" class="text-2xl font-bold">MyStore</NuxtLink>
        <nav>
            <ul class="flex space-x-4">
                <li v-for="item in navbarItems" :key="item.href">
                    <NuxtLink :to="item.href" class="hover:underline">{{ item.label }}</NuxtLink>
                </li>   
            </ul>
        </nav>
        </div>
    </header>
</template>

<script>
    import { navbarItems } from '~/data/navbar';
    export default {
        data() {
            return {
                navbarItems
            }
        }
    }
</script>