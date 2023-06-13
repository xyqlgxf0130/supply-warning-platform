<template>
  <!-- action='/api/woyee-admin/file/uploadFile'
  list-type="picture-card" -->
  <el-upload
    :disabled="disabled"
    v-model:file-list="fileList"
    :name="props.uploadName"
    ref="uploadExl"
    action=""
    :accept="accept"
    :multiple="false"
    :list-type="props.listType"
    class="avatar-uploader"
    :show-upload-list="false"
    :limit="maxCount"
    :before-upload="beforeUpload"
    :on-success="handleSuccess"
    :http-request="handleUpload"
    :show-file-list="false"
    @remove="handleRemove"
    @change="handleChange"
  >
    <template #tip v-if="showTip">
      <div class="el-upload__tip text-red">
        上传文件小于{{ props.maxSize }}MB！
      </div>
    </template>
    <div>
      <el-button text icon="plus" :disabled="disabled">{{
        props.placeholder
      }}</el-button
      ><br />
      <cu-image
        v-if="!isArray && imageUrl"
        :src="imageUrl"
        :width="imgWidth"
        :height="imgHeight"
        :preview="false"
        alt="avatar"
      />
      <cu-image
        v-if="isArray && imageUrl"
        :previewSrc="imageUrl"
        :width="imgWidth"
        :height="imgHeight"
      />
    </div>
    <!-- <el-button v-else :disabled="disabled" icon="plus">
        {{props.placeholder}}
    </el-button> -->
  </el-upload>
</template>
<script lang="ts">
import { computed, defineComponent, PropType, ref } from "vue";
import { message } from "@/utils/ui";
import { resolve } from "path";
import { reject, result } from "lodash";

function getBase64(img: Blob, callback: (base64Url: string) => void) {
  const reader = new FileReader();
  reader.addEventListener("load", () => callback(reader.result as string));
  reader.readAsDataURL(img);
}

export default defineComponent({
  name: "cuUpload",
});
</script>

<script lang="ts" setup>
import { file } from "@/api/fileApi";
import { type } from "os";
const props = defineProps({
  modelValue: {
    type: String,
  },
  /** 大小限制 */
  listType: {
    type: String,
    default: "picture", //"picture-card"
  },
  maxSize: {
    type: Number,
    default: 1,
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
    default: {},
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  /** 是否显示 */
  visible: {
    type: Boolean,
    default: true,
  },
  placeholder: {
    type: String,
    default: "点击上传",
  },
  showTip: {
    type: Boolean,
    default: true,
  },
  imgWidth: {
    type: String,
  },
  imgHeight: {
    type: String,
  },
});

const emits = defineEmits(["uploadEnd", "change", "update:modelValue"]);
const fileList = ref([]);
const uploadExl = ref();
const isArray = ref(false);
const loading = ref<boolean>(false);
const imageUrl = computed<string>({
  get() {
    if (props.modelValue) {
      if (
        props.modelValue.indexOf("[") !== -1 ||
        props.modelValue.indexOf("]") !== -1
      ) {
        isArray.value = true;
        return JSON.parse(props.modelValue);
      } else {
        isArray.value = false;
        return props.modelValue;
      }
    }
    return "";
  },
  set(val: String) {
    emits("update:modelValue", val);
  },
});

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

const beforeUpload = (file: any) => {
  console.log("beforeUpload===>", file);
  let fileType = props.fileType;
  let isFileType = true;
  if (props.fileType.indexOf("image") > -1)
    isFileType = file.type.indexOf(fileType) > -1;
  if (props.fileType.indexOf("xls") > -1) {
    isFileType =
      file.type.indexOf("excel") > -1 || file.type.indexOf("sheet") > -1;
  }

  if (!isFileType) {
    message.error(`${file.name} ` + props.acceptTip);
  }
  const isLt = file.size / 1024 / 1024 < props.maxSize;
  if (!isLt) {
    message.error("Image must smaller than " + props.maxSize + "MB!");
  }
  return isFileType && isLt; // || Upload.LIST_IGNORE;
};

const handleChange = (info: any) => {
  // console.log('handleChange==> ', info )
  if (info.status === "ready") {
    loading.value = true;
    return;
  }
  if (info.status === "success") {
    // Get this url from response in real world.
    // if(info.file.originFileObj)
    //   getBase64(info.file.originFileObj, (base64Url: string) => {
    //     imageUrl.value = base64Url;
    //     loading.value = false;
    //   });
    loading.value = false;
  }
  if (info.status === "error") {
    loading.value = false;
    message.error("文件上传发生错误！");
  }
};
//=======================================================
const picList = ref([] as any);
function handleUpload(uploadInfo: any) {
  // console.log("======begin handleUpload =====>",uploadInfo )
  const file = uploadInfo.file;
  const formData = new FormData();
  formData.append(props.uploadName, file); // uploadFileNames
  //formData.append("test", 'test' )
  if (props.uploadMethod)
    props.uploadMethod(formData, props.params).then(
      (res: any) => {
        message.success("上传成功");
        loading.value = false;
        console.log("======finish upload ====>", res);
        if (res) {
          let res0 = res[0];
          if (props.maxCount == 1) {
            emits("update:modelValue", res0.detail);
          } else {
            picList.value.push(res0.detail);
            emits("update:modelValue", JSON.stringify(picList.value));
          }
          // uploadInfo.onSuccess(res,uploadInfo.file)
          // fileInfo = {
          //     srcFile:res.,
          // }
          //me.$emit('input', filename)
          emits("uploadEnd", res0, file?.name);
          emits("change", res0, file?.name);
        }
      },
      (res: any) => {
        // message.error(res.message);
        loading.value = false;
        //this.upLock = false
      }
    );
}

function handleSuccess() {
  uploadExl.value.clearFiles(); //上传成功之后清除历史记录
}

function handleRemove(info: any) {
  // console.log("=handleRemove==>",info)
}
</script>
<style>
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
</style>
