import svgIcon from "@/components/svgIcon.vue"
import qrImg from "@/components/qrImg.vue"
import numberFmt from "@/components/numberFmt.vue"
import cuTable from "./cuTable.vue"
import cuForm from "./form/index.vue"
import cuTag from "./cuTag.vue"
import cuTip from "./cuTip.vue"
import button from "./button.vue"
import buttonGrp from "./buttonGrp.vue"
import cuSwitch from "./cuSwitch.vue"
import divider from "./divider.vue"
import cuDialog from "./cuDialog.vue"
import popup from "./buttonPopup.vue"
import cuAction from "./cuAction.vue"
import upload from "./upload.vue"
import cuImage from './cuImage.vue'
import descriptions from "./descriptions.vue"
import orgSelect from './orgSelect.vue'
import merSelect from './merSelect.vue'
import departmentSelect from './department.vue'
import iconPopup from './iconPopup.vue'
import cuCard from "./cuCard.vue"
import cuCardList from "./cuCardList.vue"
import carNumber from "./carNumber.vue"

// import { message } from 'ant-design-vue'
const components: object[] = [
  svgIcon, numberFmt, carNumber, departmentSelect,
  qrImg,
  cuTable,
  cuForm, cuAction,
  cuTag,
  cuTip,
  button, buttonGrp, popup,
  cuSwitch,
  divider,
  cuDialog,
  upload, cuImage,
  orgSelect, merSelect,
  descriptions,
  cuCard,
  cuCardList,
  iconPopup
]


const EleComponents = {
  // install 方法 接收参数app
  async install(app: any) {
    await components.forEach((comp: any) => {
      // console.log('=======comp=============>',comp )
      app.component(comp.name, comp)
    })
  },
}

export default EleComponents

