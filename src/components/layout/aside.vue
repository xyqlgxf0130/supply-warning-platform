<!--  -->
<script lang="ts" setup>
import { computed, nextTick, ref, reactive, watch } from "vue";
import { useRoute } from "vue-router";
import { usePermissionStore } from "@/store/permission";
const props = defineProps({
  collapsed: {
    type: Boolean,
    default: false,
  },
});
const menuHeight = "calc(100vh - 80px)";
const store = usePermissionStore();
const sMenu = ref();
const openKeys = ref([]);
//const selectedKey = ref()
const uniOpen = ref(true);
const routeArray = computed(() => {
  // console.log(openKeys.value,sMenu.value)
  nextTick(() => {
    // console.log('openSub===>')
    openSub();
  });
  return store.menuRouters;
});
const route = useRoute();
function openSub() {
  if (store.menuRouters && store.menuRouters.length > 1) {
    let currSub = store.menuRouters[1].path;
    for (let element of store.menuRouters) {
      if (element.path === route.matched[0].path && route.matched[0].path) {
        currSub = route.matched[0].path;
        break;
      }
    }
    // console.log('====>',currSub)
    sMenu.value.open(currSub);
  }
}

const useRouteCurrent = reactive(useRoute());
const activePath = ref();
watch(useRouteCurrent, (to) => {
  let path: string = to.path;
  activePath.value = "";
  nextTick(() => {
    activePath.value = path;
  });
});
</script>

<template>
  <el-scrollbar
    ref="scrollbarRef"
    :height="menuHeight"
    always
    class="menu-scroll"
  >
    <el-menu
      class="el-menu-vertical-demo"
      :collapse="collapsed"
      :unique-opened="uniOpen"
      :default-openeds="openKeys"
      router
      ref="sMenu"
      :default-active="activePath"
    >
      <template v-for="(route, index) in routeArray" :key="index">
        <template v-if="!route.hidden">
          <el-menu-item
            :index="route.children[0].path"
            v-if="route.showItem"
            :key="route.children[0].path"
          >
            <el-icon>
              <svg-icon name="home" />
            </el-icon>
            <span>{{ route.children[0].meta.title }}</span>
          </el-menu-item>
          <el-sub-menu :index="route.path" :key="route.path" v-else>
            <template #title>
              <el-icon>
                <svg-icon
                  v-if="route.meta.icon"
                  :name="route.meta.icon"
                  class="menu-icon"
                />
              </el-icon>
              <span>{{ route.meta.title }}</span>
            </template>
            <el-menu-item
              :index="item.path"
              v-for="item in route.children.filter((item: any) => { return !item.hidden })"
            >
              <el-icon>
                <!-- <svg-icon v-if="item.meta.icon" :name="item.meta.icon" /> -->
                <svg-icon name="标签L" color="lightgray" />
              </el-icon>
              {{ item.meta.title }}
            </el-menu-item>
          </el-sub-menu>
        </template>
      </template>
    </el-menu>
  </el-scrollbar>
</template>

<style scoped>
.menu-scroll {
  background-color: #fff;
  margin: 0 0;
  /* height: calc(100vh - 80px); */
  /* border: solid blue 1px; */
}

.menu-icon {
  width: 16px;
}
</style>