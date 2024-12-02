<template>
  <el-upload
    :disabled="disabled"
    v-model:file-list="uploadValue"
    v-loading="loading"
    :name="props.uploadName"
    action=""
    :accept="accept"
    :multiple="multiple"
    :list-type="getListType"
    :show-upload-list="props.showFileList"
    :show-file-list="props.showFileList"
    :limit="maxCount"
    :before-upload="beforeUpload"
    :http-request="handleUpload"
    @preview="handlePictureCardPreview"
    @change="handleChange"
    @remove="handleRemove"
    :class="{ hide: hideUploadBtn }"
  >
    <template #tip>
      <div class="el-upload__tip text-red">
        <div v-show="props.maxSize > 2">
          上传文件小于{{ props.maxSize }}MB！
        </div>
      </div>
    </template>
    <div v-if="props.listType == 'xls'">
      <el-button
        text
        icon="plus"
        :disabled="disabled"
        v-show="authBtn(props.name)"
        >{{ props.placeholder }}</el-button
      >
    </div>
    <div v-if="props.listType == 'picture-card'">
      <el-icon><Plus /></el-icon>
    </div>
    <!-- banner -->
    <div v-if="props.listType == 'banner'">
      <el-button
        text
        icon="plus"
        :disabled="disabled"
        style="margin-bottom: 10px"
        >{{ props.placeholder }}</el-button
      ><br />
      <div v-if="uploadValue.length != 0" class="banner-box">
        <!-- 上传图片初始 -->
        <!-- <el-icon><Plus /></el-icon> -->
        <div v-for="img in uploadValue" :key="img.url" style="display: flex">
          <div
            class="banner-item"
            :style="{
              height: props.imgHeight + 'px',
              width: props.imgWidth + 'px',
            }"
          >
            <cu-image
              :src="img.url"
              :width="props.imgWidth + 'px'"
              :height="props.imgHeight + 'px'"
            ></cu-image>
            <div
              class="del-box"
              :style="{
                height: props.imgHeight + 'px',
                lineHeight: props.imgHeight + 'px',
              }"
            >
              <el-icon @click.stop="seeDetail(img.url as string)">
                <ZoomIn />
              </el-icon>
              <el-icon
                @click.stop="removeBannerImage(img.url as string)"
                style="margin-left: 10px"
                v-if="!disabled"
              >
                <Delete />
              </el-icon>
              <!-- <span v-if="props.maxCount > 1">点击空白处继续上传</span> -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </el-upload>

  <el-dialog v-model="dialogVisible">
    <img w-full :src="dialogImageUrl" alt="Preview Image" />
  </el-dialog>
</template>

<script lang="ts">
import {
  computed,
  defineComponent,
  PropType,
  ref,
  reactive,
  nextTick,
} from "vue";
import { message } from "@/utils/ui";

export default defineComponent({
  name: "cuUpload",
});
</script>

<script lang="ts" setup>
import type { UploadProps, UploadUserFile } from "element-plus";
import { usePermissionStore } from "@/store/permission";
import { file } from "@/api/fileApi";
const props = defineProps({
  value: {
    type: String as any,
  },
  name: {
    type: String as any,
  },
  /** 大小限制 */
  listType: {
    type: String,
    default: "picture-card", //"picture-card"
  },
  maxSize: {
    type: Number,
    default: 2,
  },
  maxCount: {
    type: Number,
    default: 1,
  },
  uploadMethod: {
    type: Function,
    default: file.upload,
  },
  uploadName: {
    type: String,
    default: "file",
  },
  fileType: {
    type: String,
    default: "image",
  },
  acceptTip: {
    type: String,
    default: "文件类型不正确！",
  },
  params: {
    type: Object,
    default: () => {
      return {};
    },
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  placeholder: {
    type: String,
    default: "点击上传",
  },
  multiple: {
    type: Boolean,
    default: false,
  },
  showFileList: {
    type: Boolean,
    default: true,
  },
  imgWidth: {
    type: Number,
    default: 375,
  },
  imgHeight: {
    type: Number,
    default: 200,
  },
});

const store = usePermissionStore();
function authBtn(name: string) {
  //console.log("===>", name ,store.buttons[name])
  if (!name) return true;
  if (store.buttons[name]) {
    return true;
  }
  return false;
}

const hideUploadBtn = computed(() => {
  return uploadValue.value.length >= props.maxCount;
});

const uploadValue = computed((): UploadUserFile[] => {
  const newVal = ref<UploadUserFile[]>([]);
  if (props.value) {
    if (props.value.indexOf("[") !== -1 || props.value.indexOf("]") !== -1) {
      // console.log("props.value", props.value);
      newVal.value = JSON.parse(props.value).map(
        (url: string, index: number) => {
          return {
            name: "uploadImg_" + index,
            url,
            status: "success",
          };
        }
      );
      // console.log('newVal.value', newVal.value)
    } else {
      newVal.value = [
        {
          name: "uploadImg_0",
          url: props.value,
          status: "success",
        },
      ];
    }
  }
  return newVal.value;
});

const emits = defineEmits(["uploadEnd", "change", "update:value"]);
const loading = ref<boolean>(false);
const isImage = computed(() => {
  return props.fileType.indexOf("image") > -1;
});

const accept = computed(() => {
  if (props.fileType === "image") {
    return "image/*";
  }
  if (props.fileType === "xls") {
    return ".xls,.xlsx";
  }
  return "";
});

const getListType = computed(() => {
  if (
    props.listType == "picture-card" ||
    props.listType == "picture" ||
    props.listType == "xls"
  ) {
    return props.listType;
  }
  return "picture";
});

const beforeUpload = (file: any) => {
  let fileType = props.fileType;
  let isFileType = true;
  if (props.fileType.indexOf("image") > -1)
    isFileType = file.type.indexOf(fileType) > -1;
  if (props.fileType.indexOf("xls") > -1) {
    isFileType =
      file.type.indexOf("excel") > -1 || file.type.indexOf("sheet") > -1;
  }

  if (!isFileType) {
    loading.value = false;
    message.error(`${file.name} ` + props.acceptTip);
  }
  const isLt = file.size / 1024 / 1024 < props.maxSize;
  if (!isLt) {
    loading.value = false;
    message.error("Image must smaller than " + props.maxSize + "MB!");
  }
  return isFileType && isLt; // || Upload.LIST_IGNORE;
};

const handleChange = (info: any) => {
  if (info.status === "ready") {
    loading.value = true;
    return;
  }
  if (info.status === "success") {
    loading.value = false;
  }
  if (info.status === "error") {
    loading.value = false;
    message.error("文件上传发生错误！");
  }
};

function handleUpload(uploadInfo: any) {
  // console.log("======begin handleUpload =====>", uploadInfo);
  const file = uploadInfo.file;
  const formData = new FormData();
  formData.append(props.uploadName, file); // uploadFileNames
  //formData.append("test", 'test' )
  if (props.uploadMethod)
    return props.uploadMethod(formData, props.params).then(
      (res: any) => {
        if (res) {
          message.success("上传成功");
          loading.value = false;
          console.log("======finish upload ====>", res);
          let res0 = res[0];
          let images: string[] = [];

          if (props.maxCount == 1) {
            emits("update:value", res0.detail);
          } else {
            for (let img of uploadValue.value) {
              if (img.status == "success") {
                images.push(img.url as string);
              }
            }
            images.push(res0.detail);
            // console.log('images:', images.toString())
            emits("update:value", JSON.stringify(images));
          }
          emits("uploadEnd", res0, file?.name);
          emits("change", res0, file?.name);
        }
      },
      (res: any) => {
        loading.value = false;
      }
    );
}

function removeBannerImage(url: string) {
  let image = uploadValue.value.filter((item: any) => {
    return item.url != url;
  });
  // emits("update:value", JSON.stringify(image));
  let img = image.map((item) => {
    return item.url;
  });
  emits("update:value", JSON.stringify(img));
  return false;
}

function handleRemove(file: any) {
  emits("update:value", "");
  // hideUploadBtn.value = uploadValue.length >=props.maxCount
  // console.log("=handleRemove==>",file,rawFile)
}

const dialogImageUrl = ref("");
const dialogVisible = ref(false);
const handlePictureCardPreview: UploadProps["onPreview"] = (uploadFile) => {
  dialogImageUrl.value = uploadFile.url!;
  dialogVisible.value = true;
};

function seeDetail(url: string) {
  dialogImageUrl.value = url!;
  dialogVisible.value = true;
}
</script>

<style lang="less" scoped>
.avatar-uploader > .ant-upload {
  width: 128px;
  height: 128px;
}
.ant-upload-select-picture-card i {
  font-size: 32px;
  color: #999;
}

.ant-upload-select-picture-card .ant-upload-text {
  margin-top: 8px;
  color: #666;
}

.hide {
  :deep(.el-upload--picture-card) {
    display: none !important;
  }
}
.banner-box {
  // background-color: var(--el-fill-color-lighter);
  // border: 1px dashed var(--el-border-color-darker);
  border-radius: 6px;
  box-sizing: border-box;
  text-align: center;
  font-size: 28px;
  display: flex;
  flex-wrap: wrap;
  // display: grid;
  // grid-template-columns: repeat(2, 200px);

  .banner-item {
    height: 200px;
    position: relative;
    &:hover {
      .del-box {
        display: block;
      }
    }
    .del-box {
      display: none;
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      background-color: var(--el-overlay-color-lighter);
      color: #fff;
      line-height: 30px;
      span {
        font-size: 14px;
        display: block;
      }
    }
  }
}
</style>