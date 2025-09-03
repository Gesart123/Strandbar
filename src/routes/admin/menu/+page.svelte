<script>
  export let data;

  const categoryTitles = {
    cold: "Cold Drinks",
    hot: "Hot Drinks",
    alcoholic: "Alcoholic Beverages",
    snacks: "Snacks"
  };
</script>

<div class="bg-blue-50 min-h-screen">
  <div class="container mx-auto px-4 py-12">
    <div class="text-center mb-12">
      <h1 class="text-4xl font-bold text-blue-900 mb-4">Beach Bar Menu</h1>
      <p class="text-xl text-gray-600">
        Refresh yourself with our delicious drinks and snacks
      </p>
    </div>

    {#each [...new Set(data.drinks.map(d => d.category))] as category}
      <div class="mb-12">
        <h2 class="text-2xl font-semibold text-blue-800 mb-6 border-b-2 border-blue-200 pb-2">
          {categoryTitles[category] || category}
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          {#each data.drinks.filter(d => d.category === category) as item}
            <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div class="flex justify-between items-start mb-2">
                <h3 class="text-xl font-medium text-blue-900">{item.name}</h3>
                <span class="text-blue-700 font-bold text-lg">€{item.price}</span>
              </div>
              {#if item.description}
                <p class="text-gray-600">{item.description}</p>
              {/if}
            </div>
          {/each}
        </div>
      </div>
    {/each}
  </div>
</div>
