<script>
  import { onMount } from 'svelte';

  let currentSlide = 0;
  const slides = [
    { title: "Welcome to Africana Beach", subtitle: "A relaxing place by the Mediterranean" },
    { title: "Crystal Clear Waters", subtitle: "Swim and enjoy our pristine bay" },
    { title: "Beach Bar & Snacks", subtitle: "Taste refreshing drinks and food" }
  ];

  onMount(() => {
    const interval = setInterval(() => {
      currentSlide = (currentSlide + 1) % slides.length;
    }, 5000);

    return () => clearInterval(interval);
  });
</script>

<div class="relative h-screen overflow-hidden">
  {#each slides as slide, index}
    <div
      class="absolute inset-0 transition-opacity duration-700 ease-in-out flex items-center justify-center"
      class:opacity-100={currentSlide === index}
      class:opacity-0={currentSlide !== index}
      class:z-10={currentSlide === index}
      class:z-0={currentSlide !== index}
      style={`background-color: hsl(${index * 60}, 70%, 60%)`}
    >
      <div class="bg-black bg-opacity-40 p-8 rounded-lg text-center text-white">
        <h1 class="text-4xl md:text-6xl font-bold mb-4">{slide.title}</h1>
        <p class="text-lg md:text-2xl mb-6">{slide.subtitle}</p>
        <a href="/login" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-lg font-semibold shadow">
          View Our Menu
        </a>
      </div>
    </div>
  {/each}

  <div class="absolute bottom-5 left-0 right-0 flex justify-center gap-2 z-20">
    {#each slides as _, index}
      <button
        type="button"
        on:click={() => currentSlide = index}
        class={`w-3 h-3 rounded-full transition-all ${currentSlide === index ? 'bg-white' : 'bg-white/50'}`}
      >
        <span class="sr-only">Slide {index + 1}</span>
      </button>
    {/each}
  </div>
</div>
