<template>
  <div class="event-info">
    <div class="info-row"><strong>事件名称：</strong>{{ eventName }}</div>
    <div class="info-row"><strong>经度：</strong>{{ lng }}</div>
    <div class="info-row"><strong>纬度：</strong>{{ lat }}</div>
    <div class="info-row"><strong>事件类型：</strong>{{ eventType }}</div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  eventName: String,
  lng: String,
  lat: String,
  eventType: String,
  eventData: Object,
});
</script>


  <style>
.event-info {
  padding: 10px;
  min-width: 200px;
}

.info-row {
  margin-bottom: 5px;
  padding-bottom: 3px;
  border-bottom: 1px solid #f0f0f0;
  line-height: 1.4;
}
</style>