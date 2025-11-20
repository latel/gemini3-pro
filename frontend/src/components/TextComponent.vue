<template>
  <div :style="{ fontSize: config.fontSize + 'px', textAlign: config.align as any }">
    {{ config.content }}
  </div>
</template>

<script setup lang="ts">
defineProps<{
  config: {
    content: string;
    fontSize: number;
    align: string;
  }
}>();
</script>
