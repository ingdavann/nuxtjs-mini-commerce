<template>
    <section class="">
        <section class="bg-white dark:bg-gray-900">
    <div class="w-[90%] mx-auto grid px-4 pt-20 pb-8 lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12 lg:pt-28">
        <div class="mr-auto place-self-center lg:col-span-7">
            <h1
                class="max-w-2xl mb-4 text-4xl font-extrabold leading-none tracking-tight md:text-5xl xl:text-6xl dark:text-white">
                Building digital <br>products &amp; brands.
            </h1>

            <p class="max-w-2xl mb-6 font-light text-gray-500 lg:mb-8 md:text-lg lg:text-xl dark:text-gray-400">This
                free and open-source landing page template was built using the utility classes from
                <a target="_blank" class="hover:underline">Tailwind CSS</a> and based on the
                components from the <a href="#/" class="hover:underline" target="_blank">Flowbite Library</a> and the
                <a href="https://flowbite.com/blocks/" target="_blank" class="hover:underline">Blocks System</a>.
            </p>

            <div class="space-y-4 sm:flex sm:space-y-0 sm:space-x-4">

                <Button label="Buy Now"
                :pt="{
                    root:{
                    class: `
                    px-5 py-3 text-sm font-medium text-center text-white rounded-lg bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800`
                    }
                }"
                 />


               <Button type="button" label="Search" icon="pi pi-search" :loading="loading" @click="load" />
            </div>
        </div>

        <div class="hidden lg:mt-0 lg:col-span-5 lg:flex">
            <img src="https://demo.themesberg.com/landwind/images/hero.png" alt="hero image">
        </div>

    </div>
</section>
    </section>
</template>

<script>
    import Button from 'primevue/button';
    export default {
        name: 'HeroSection',
        components: {
            Button
        }
    }
</script>