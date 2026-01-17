<template>
  <div class="contain">
    <div class="top">
      <div class="left1">
        <div class="title1">工厂赋码数量(盒)</div>
        <div class="num1">5,000,000</div>
        <div class="tip1">激活率 99.5%</div>
      </div>
      <div class="left2">
        <div class="title1">仓库出库扫码(箱)</div>
        <div class="num1">200,000</div>
        <div class="tip1">扫码率 50%</div>
      </div>
      <div class="middle">
        <div class="title2">经销商收货扫码(箱)</div>
        <div class="num2">100,000</div>
        <div class="tip2">新鲜度350天</div>
      </div>
      <div class="right1">
        <div class="title3">稽查案件(件)</div>
        <div class="num3">3,000</div>
        <div class="tip3">新鲜度320天</div>
      </div>
      <div class="right2">
        <div class="title3">门店扫码(盒)</div>
        <div class="num3">500,000</div>
        <div class="tip3">新鲜度300天</div>
      </div>
    </div>
    <map-box class="middle-map"></map-box>
    <div class="bottom">
      <div class="title">预警驾驶舱</div>
      <div class="table-wrapper">
        <el-table :data="tableData" class="warning-table" :header-cell-style="headerCellStyle" :cell-style="cellStyle"
          stripe>
          <el-table-column prop="time" label="时间" />
          <el-table-column prop="address" label="地区" />
          <el-table-column prop="type" label="预警类型" />
          <el-table-column prop="nums" label="数量" />
          <el-table-column label="级别">
            <template #default="{ row }">
              <span class="level-tag" :style="{ color: getLevelColor(row.level) }">
                {{ getLevelText(row.level) }}
              </span>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import mapBox from "./map-box.vue";

const tableData = [
  {
    time: '2016-05-03',
    address: '北京',
    type: 'XXXXXXXXXXX',
    nums: 2107,
    level: '1',
  },
  {
    time: '2016-05-03',
    address: '上海',
    type: 'XXXXXXXXXXX',
    nums: 2107,
    level: '2',
  }, {
    time: '2016-05-03',
    address: '广州',
    type: 'XXXXXXXXXXX',
    nums: 2107,
    level: '3',
  }, {
    time: '2016-05-03',
    address: '深圳',
    type: 'XXXXXXXXXXX',
    nums: 2107,
    level: '2',
  }, {
    time: '2016-05-03',
    address: '江苏',
    type: 'XXXXXXXXXXX',
    nums: 2107,
    level: '3',
  }, {
    time: '2016-05-03',
    address: '安徽',
    type: 'XXXXXXXXXXX',
    nums: 2107,
    level: '1',
  }, {
    time: '2016-05-03',
    address: '江苏',
    type: 'XXXXXXXXXXX',
    nums: 2107,
    level: '3',
  }, {
    time: '2016-05-03',
    address: '安徽',
    type: 'XXXXXXXXXXX',
    nums: 2107,
    level: '1',
  }, {
    time: '2016-05-03',
    address: '江苏',
    type: 'XXXXXXXXXXX',
    nums: 2107,
    level: '3',
  }, {
    time: '2016-05-03',
    address: '安徽',
    type: 'XXXXXXXXXXX',
    nums: 2107,
    level: '1',
  },
]

const headerCellStyle = {
  background: '#6C498C',
  color: '#FFFFFF',
  borderColor: 'transparent',
}

const cellStyle = {
  color: '#FFFFFF',
  borderColor: 'transparent',
}

const getLevelText = (level: string) => {
  if (level === '1') return '高'
  if (level === '2') return '中'
  if (level === '3') return '低'
  return level
}

const getLevelColor = (level: string) => {
  if (level === '1') return '#FF0D0D' // 高
  if (level === '2') return '#FF760D' // 中
  if (level === '3') return '#00CB5B' // 低
  return '#FFFFFF'
}
</script>


<style scoped lang="less">
.contain {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 100%;

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: absolute;
    top: 40px;
    left: 0;
    right: 0;

    .title1 {
      font-weight: 400;
      font-size: 15px;
      color: #FFFFFF;
      position: absolute;
      top: 17px;
      left: 20px;
    }

    .num1 {
      font-weight: bold;
      font-size: 26px;
      color: #FFFFFF;
      position: absolute;
      top: 46px;
      left: 20px;
    }

    .tip1 {
      font-weight: 400;
      font-size: 15px;
      color: #EF8100;
      position: absolute;
      top: 80px;
      left: 20px;
    }

    .title2 {
      font-weight: 400;
      font-size: 15px;
      color: #FFFFFF;
      font-style: normal;
      width: 140px;
      position: absolute;
      top: -54px;
    }

    .num2 {
      font-weight: bold;
      font-size: 26px;
      color: #FFFFFF;
      font-style: normal;
      position: absolute;
      top: -26px;
    }

    .tip2 {
      font-weight: 400;
      font-size: 15px;
      color: #EF8100;
      font-style: normal;
      position: absolute;
      top: 8px;
    }


    .title3 {
      font-weight: 400;
      font-size: 15px;
      color: #FFFFFF;
      position: absolute;
      top: 17px;
      right: 20px;
    }

    .num3 {
      font-weight: bold;
      font-size: 26px;
      color: #FFFFFF;
      position: absolute;
      top: 46px;
      right: 20px;
    }

    .tip3 {
      font-weight: 400;
      font-size: 15px;
      color: #EF8100;
      position: absolute;
      top: 80px;
      right: 20px;
    }


    .left1 {
      background-image: url("../static/img/leftBox.png");
      background-size: 100% 100%;
      position: relative;
      width: 253px;
      height: 118px;
      top: -92px;
    }

    .left2 {
      background-image: url("../static/img/leftBox.png");
      background-size: 100% 100%;
      position: relative;
      width: 253px;
      height: 118px;
      top: -60px;
    }

    .middle {
      background-image: url("../static/img/middleBox.png");
      background-size: 100% 100%;
      position: relative;
      width: 128px;
      height: 96px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .right1 {
      background-image: url("../static/img/rightBox.png");
      background-size: 100% 100%;
      position: relative;
      width: 253px;
      height: 118px;
      top: -60px;
    }

    .right2 {
      background-image: url("../static/img/rightBox.png");
      background-size: 100% 100%;
      position: relative;
      width: 253px;
      height: 118px;
      top: -92px;
    }
  }

  .middle-map {
    position: absolute;
    top: 90px;
    left: 0;
    right: 0;
  }

  .bottom {
    background-image: url("../static/img/table.png");
    background-size: 100% 100%;
    background-repeat: no-repeat;
    position: absolute;
    height: 252px;
    width: 100%;
    bottom: 40px; // 表格距离背景图片底部 10px
    padding: 14px 20px;
    box-sizing: border-box;
  }

  .title {
    height: 40px;
    line-height: 40px;
    color: #FFFFFF;
    font-size: 18px;
    font-weight: 600;
    padding: 0 20px;
    box-sizing: border-box;
    margin-top: 10px;
  }

  .table-wrapper {
    padding: 0 20px;
    // 高度自适应，超出部分滚动
    max-height: calc(100% - 60px); // 底部整体区域高度减去标题和底部间距
    overflow-y: auto;
    overflow-x: hidden;

    // 隐藏滚动条但保留滚动能力
    scrollbar-width: none; // Firefox
    -ms-overflow-style: none; // IE/Edge

    &::-webkit-scrollbar {
      display: none; // Chrome/Safari
    }
  }

  .warning-table {
    width: 100%;
    background: transparent;
  }

  // 斑马纹行背景色：浅色行透明，深色行为 #5E3485
  :deep(.el-table__body tr.el-table__row > td) {
    // background-color: transparent !important; // 浅色行透明
    background-color: #471C6C !important; // 深色行为指定紫色
  }

  :deep(.el-table__body tr.el-table__row--striped > td) {
    background-color: #5E3485 !important; // 深色行为指定紫色
  }

  :deep(.el-table__inner-wrapper) {
    background: transparent;
  }

  :deep(.el-table__body-wrapper),
  :deep(.el-table__header-wrapper),
  :deep(.el-table),
  :deep(.el-table__body),
  :deep(.el-table__header) {
    background-color: transparent !important;
  }

  // 去掉单元格和行的边框、底部白色虚线
  :deep(.el-table__cell),
  :deep(.el-table__row) {
    border-color: transparent !important;
  }

  :deep(.el-table__inner-wrapper::before) {
    background-color: transparent !important;
  }

  .level-tag {
    font-weight: 600;
  }
}
</style>