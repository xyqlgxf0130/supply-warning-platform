<template>
  <div class="contain">
    <div class="containItem" v-for="(item, index) in 6" :key="index">
      <div class="num" :style="{ color: getTitleColor(index) }">58</div>
      <div class="title">跨渠道窜货</div>
    </div>
  </div>
</template>

<script setup lang="ts">
const getTitleColor = (index: number): string => {
  if (index === 0 || index === 3) {
    return '#EF8100';
  } else if (index === 1 || index === 4) {
    return '#00CB5B';
  } else {
    return '#FF5555';
  }
};
</script>


<style scoped lang="less">
.contain {
  margin-top: 20px;
  display: grid;
  grid-template-columns: repeat(3, 2fr);
  gap: 15px;

  .containItem {
    background-image: url("../static/img/warningBox.png");
    background-size: 100% 100%;
    height: 97px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    .num {
      font-family: DIN Alternate;
      font-weight: bold;
      font-size: 28px;
    }

    .title {
      margin-top: 5px;
      height: 24px;
      font-family: Source Han Sans CN;
      font-weight: 400;
      font-size: 16px;
      color: #FFFFFF;
    }
  }
}
</style>