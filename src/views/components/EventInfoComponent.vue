<template>
  <div class="event-info" :class="getStatusClass(eventType)">
    {{ eventName || '未知' }}{{ getStatusText(eventType) }}
    <!-- <div class="info-header" :class="getStatusClass(eventType)">
      <h3 class="info-title">标点信息</h3>
    </div>
    <div class="info-content">
      <div class="info-item">
        <span class="info-label">名称：</span>
        <span class="info-value">{{ eventName || '未知' }}</span>
      </div>
      <div class="info-item">
        <span class="info-label">状态：</span>
        <span class="info-value" :class="getStatusClass(eventType)">
          {{ getStatusText(eventType) }}
        </span>
      </div>
    </div> -->
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  eventName: String,
  lng: String,
  lat: String,
  eventType: [String, Number],
  eventData: Object,
});

// 获取状态文本
const getStatusText = (type: string | number | undefined) => {
  const typeValue = String(type);
  if (typeValue === '0') {
    return '故障';
  } else if (typeValue === '1') {
    return '上线';
  }
  return '未知';
};

// 获取状态样式类
const getStatusClass = (type: string | number | undefined) => {
  const typeValue = String(type);
  if (typeValue === '0') {
    return 'status-abnormal';
  } else if (typeValue === '1') {
    return 'status-normal';
  }
  return 'status-unknown';
};
</script>

<style>
.tdt-infowindow-content-wrapper {
  padding: 0;
  box-shadow: none;
  position: relative;
  bottom: -4px;
}

.tdt-infowindow-content {
  margin: 0;
}

.tdt-infowindow-tip-container .tdt-infowindow-tip {
  display: none;
}


.tdt-container a.tdt-infowindow-close-button {
  display: none;
}
</style>

<style scoped lang="less">
.event-info {
  padding: 4px 5px;
  border-radius: 4px;
  font-family: MicrosoftYaHei;
  font-size: 12px;
  color: #FFFFFF;
  line-height: 16px;

  &.status-normal {
    background: #0E5FFF;
  }

  &.status-abnormal {
    background: #F53F3F;
  }
}
</style>