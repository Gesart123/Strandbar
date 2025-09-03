<script>
    import { enhance } from '$app/forms';
    export let data;
    
    let drinks = data.drinks;
    let showForm = false;
    let newDrink = {
      name: '',
      description: '',
      price: '',
      category: 'cold'
    };
    
    function addDrink() {
      showForm = true;
    }
    
    function categorizeDrinks(drinks) {
      const categorized = {};
      drinks.forEach(drink => {
        if (!categorized[drink.category]) {
          categorized[drink.category] = [];
        }
        categorized[drink.category].push(drink);
      });
      return categorized;
    }
    
    $: categorizedDrinks = categorizeDrinks(drinks);
  </script>
  
  <div class="container mx-auto px-4 py-8">
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-blue-900">Drink Management</h1>
      <button on:click={addDrink} class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
        Add New Drink
      </button>
    </div>
  
    {#if showForm}
      <div class="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 class="text-xl font-semibold mb-4">Add New Drink</h2>
        <form method="POST" action="?/addDrink" use:enhance>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700">Name</label>
              <input type="text" id="name" name="name" required bind:value={newDrink.name}
                     class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
            </div>
            <div>
              <label for="price" class="block text-sm font-medium text-gray-700">Price (€)</label>
              <input type="number" id="price" name="price" step="0.01" required bind:value={newDrink.price}
                     class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
            </div>
          </div>
          <div class="mb-4">
            <label for="description" class="block text-sm font-medium text-gray-700">Description</label>
            <textarea id="description" name="description" rows="2" bind:value={newDrink.description}
                      class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"></textarea>
          </div>
          <div class="mb-4">
            <label for="category" class="block text-sm font-medium text-gray-700">Category</label>
            <select id="category" name="category" bind:value={newDrink.category}
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
              <option value="cold">Cold Drinks</option>
              <option value="hot">Hot Drinks</option>
              <option value="alcoholic">Alcoholic Beverages</option>
              <option value="snacks">Snacks</option>
            </select>
          </div>
          <div class="flex justify-end space-x-2">
            <button type="button" on:click={() => showForm = false} 
                    class="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded">
              Cancel
            </button>
            <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
              Save Drink
            </button>
          </div>
        </form>
      </div>
    {/if}
  
    {#each Object.entries(categorizedDrinks) as [category, categoryDrinks]}
      <div class="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 class="text-2xl font-semibold mb-4 text-blue-800 capitalize">{category} Drinks</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {#each categoryDrinks as drink}
            <div class="border border-gray-200 rounded-lg p-4">
              <div class="flex justify-between items-start">
                <h3 class="text-lg font-medium text-blue-900">{drink.name}</h3>
                <span class="text-blue-700 font-bold">€{drink.price}</span>
              </div>
              {#if drink.description}
                <p class="text-gray-600 mt-2 text-sm">{drink.description}</p>
              {/if}
              <form method="POST" action="?/deleteDrink" use:enhance class="mt-4">
                <input type="hidden" name="id" value={drink.id} />
                <button type="submit" class="text-red-600 hover:text-red-800 text-sm">
                  Delete
                </button>
              </form>
            </div>
          {/each}
        </div>
      </div>
    {/each}
  </div>