<script lang="ts">
  let count = 0
</script>

<div>
  <p>Svelte: {count}</p>
  <button on:click={() => count++}>+1</button>
</div>
