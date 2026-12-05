<script setup lang="ts">
defineProps<{ prefix: string }>()
</script>

<template>
  <defs>
    <symbol :id="prefix + '-user'" viewBox="0 0 54 24">
      <use :href="'#' + prefix + '-web'" width="24" height="24" />
      <path d="m29 5-5 14" fill="none" stroke="currentColor" stroke-width="1.3" opacity=".6" />
      <use :href="'#' + prefix + '-app'" x="30" width="24" height="24" />
    </symbol>
    <symbol :id="prefix + '-cms'" viewBox="0 0 24 24">
      <g fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round">
        <rect x="2" y="3.5" width="13.6" height="5" rx="1.3" />
        <path d="M2 11v3.4c0 .7.6 1.1 1.3 1.1h4.5M2 18v2.5c0 .7.6 1 1.3 1h4.4M5 6h2.3M5 12.5h1.7" />
        <path d="m11 11 4.6-2.3 4.7 2.3v4.4c0 2.4-2.6 4.5-4.7 5.5-2.2-1-4.6-3.1-4.6-5.5z" />
        <path d="m13.6 14.8 1.5 1.6 2.8-3.2" />
      </g>
    </symbol>
    <symbol :id="prefix + '-web'" viewBox="0 0 24 24">
      <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2" y="3.5" width="20" height="14.5" rx="2" />
        <path d="M2 7.5h20M5 5.5h.1M8 5.5h.1M12 18v3m-4 0h8" />
        <path d="m10.5 10 4.4 2.8-2.2.6-.9 2.2z" />
      </g>
    </symbol>
    <symbol :id="prefix + '-app'" viewBox="0 0 24 24">
      <g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <rect x="6" y="2" width="12" height="20" rx="2.5" />
        <path d="M10 4h4m-3 15.5h2" />
        <rect x="9" y="8" width="2.2" height="2.2" rx=".3" />
        <rect x="13" y="8" width="2.2" height="2.2" rx=".3" />
        <path d="M9 13h6" />
      </g>
    </symbol>
    <symbol :id="prefix + '-gateway'" viewBox="0 0 24 24">
      <g fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
        <path d="M1.5 12H8m1.5-3h4l3.5-4h4M9.5 15h4l3.5 4h4m-5.5-7H22" />
        <path d="m19.5 3 2 2-2 2m0 3 2 2-2 2m0 3 2 2-2 2" />
        <circle cx="9.3" cy="12" r="3.3" />
      </g>
    </symbol>
    <symbol :id="prefix + '-auth'" viewBox="0 0 24 24">
      <g fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">
        <path d="M12 2 20 5v6c0 5.2-4.4 9.1-8 11-3.6-1.9-8-5.8-8-11V5z" />
        <circle cx="10.1" cy="10.6" r="2" />
        <path d="m11.7 12 3 2.8 1.6-1.5m-1.5 1.5-1.2 1.1" />
      </g>
    </symbol>
    <symbol :id="prefix + '-profile'" viewBox="0 0 24 24">
      <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <circle cx="8.2" cy="10" r="2.1" />
        <path d="M4.8 16.3c.2-4.1 6.6-4.1 6.8 0M15 9h4m-4 3h4m-4 3h2.5" />
      </g>
    </symbol>
    <symbol :id="prefix + '-orders'" viewBox="0 0 24 24">
      <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
        <path d="M5 2.5h14v19l-2.3-1.5-2.4 1.5-2.3-1.5-2.4 1.5-2.3-1.5L5 21.5zM8 7h8M8 10.4h6" />
        <path d="m8.5 15 1.7 1.8 4.7-4.2" />
      </g>
    </symbol>
    <symbol :id="prefix + '-catalog'" viewBox="0 0 24 24">
      <g fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">
        <path d="m12 2 9.3 5.2v9.5L12 22l-9.3-5.3V7.2zM2.7 7.2 12 12.4l9.3-5.2M12 12.5v9.1M7 4.9l9.4 5.3v4.4" />
      </g>
    </symbol>
    <symbol :id="prefix + '-search'" viewBox="0 0 24 24">
      <g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
        <circle cx="10" cy="10" r="6.8" />
        <path d="m15.2 15.2 5.5 5.5M6.8 9h6.4m-6.4 3h4" />
      </g>
    </symbol>
    <symbol :id="prefix + '-notify'" viewBox="0 0 24 24">
      <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
        <path d="M12 3V2m-5.5 7a5.5 5.5 0 0 1 11 0v3.2c0 2.1.6 2.9 2.4 4.7H4.1c1.7-1.8 2.4-2.6 2.4-4.7zM9.5 19.4a2.7 2.7 0 0 0 5 0M3.4 6.6a8.9 8.9 0 0 0-1 4.1m18.2-4.1a8.9 8.9 0 0 1 1 4.1" />
      </g>
    </symbol>
  </defs>
</template>
