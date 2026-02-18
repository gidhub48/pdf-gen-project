<script setup lang="ts">
import { reactive } from 'vue'
import pdfMake, { fonts } from 'pdfmake/build/pdfmake'
import pdfFonts from '@/assets/fonts/th-sarabun' // must export { pdfMake: { vfs: {...} } }
import { ref } from 'vue'
import { DocDef } from './docdef'
import Swal from 'sweetalert2'
import { province, eduLevel } from './formSelect'
;(pdfMake as any).vfs = pdfFonts
// จังหวัดต้องเริ่มก่อน
const form = ref()

pdfMake.fonts = {
  Roboto: {
    normal: 'THSarabun.woff',
    bold: 'THSarabunBold.woff',
  },
  THSarabun: {
    normal: 'THSarabun.woff',
    bold: 'THSarabunBold.woff',
  },
  THSarabunIT9: {
    normal: 'THSarabunIT9.woff',
    bold: 'THSarabunIT9Bold.woff',
  },
}

const user = reactive({
  firstName: '',
  lastName: '',
  age: '',
  dob: '',
  gender: '',
  nationalID: '',
  education: {
    grade: '',
    level: '',
    institute: '',
  },
  address: {
    houseNo: '',
    villageNo: '',
    alley: '',
    road: '',
    subDistrict: '',
    district: '',
    province: '',
    post: '',
  },
})

const recipient = reactive({
  address: {
    houseNo: '',
    villageNo: '',
    alley: '',
    road: '',
    subDistrict: '',
    district: '',
    province: '',
    post: '',
  },
})

const parent = reactive({
  firstName: '',
  lastName: '',
  position: '',
  nationalID: '',
  workingPeriod: '',
  gender: '',
  contact: {
    personalPhone: '',
    workPhone: '',
  },
  affiliation: {
    department: '',
    district: '',
    province: '',
    post: '',
  },
})

const gender_items = ref(['นาย', 'นาง', 'นางสาว'])

const required = (v: any) => !!v || 'กรุณากรอกข้อมูล'
const isNumber = (v: string) => !v || /^[0-9]+$/.test(v) || 'ต้องเป็นตัวเลขเท่านั้น'
const nationalIdRule = (v: string) => /^[0-9]{13}$/.test(v) || 'เลขบัตรประชาชนต้องมี 13 หลัก'
const phoneRule = (v: string) => /^[0-9]{9,10}$/.test(v) || 'เบอร์โทรต้องมี 9-10 หลัก'
const ageRule = (v: string) => {
  const n = Number(v)

  return (n >= 5 && n <= 100) || 'อายุไม่ถูกต้อง'
}
const gradeRule = (v: string) => {
  const n = Number(v)
  return (n >= 0 && n <= 4) || 'เกรดต้องอยู่ระหว่าง 0 - 4'
}

async function downloadPDF() {
  try {
    const docdef: any = DocDef(user, parent, recipient)
    const { valid } = await form.value.validate()

    if (!valid) {
      await Swal.fire({
        icon: 'warning',
        title: 'กรอกข้อมูลให้ครบก่อน',
      })
      return
    }

    pdfMake.createPdf(docdef).open()

    // Swal.fire({
    //   icon: 'success',
    //   title: 'สำเร็จ!',
    //   text: 'เปิดไฟล์ PDF แล้ว',
    //   timer: 1500,
    //   showConfirmButton: false,
    // })
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'เกิดข้อผิดพลาด',
      text: 'ไม่สามารถสร้าง PDF ได้',
    })
  }
}
</script>

<template>
  <v-container>
    <v-sheet class="mx-auto" max-width="960">
      <v-form ref="form" @submit.prevent="downloadPDF">
        <fieldset>
          <legend>ข้อมูลส่วนตัว</legend>

          <v-row>
            <v-col cols="12" md="3">
              <v-select v-model="user.gender" :items="gender_items" label="คำนำหน้า"></v-select>
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field v-model="user.firstName" label="ชื่อ" :rules="[required]" />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field v-model="user.lastName" label="นามสกุล" :rules="[required]" />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="user.age"
                label="อายุ"
                type="number"
                :rules="[required, isNumber, ageRule]"
              />
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" md="8">
              <v-text-field
                v-model="user.nationalID"
                label="เลขประจำตัวประชาชน"
                maxlength="13"
                counter
                :rules="[required, isNumber, nationalIdRule]"
              />
            </v-col>
            <v-col cols="12" md="4">
              <v-date-input
                label="วัน-เดือน-ปี เกิด"
                v-model="user.dob"
                prepend-icon=""
                prepend-inner-icon="$calendar"
              >
              </v-date-input>
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" md="4">
              <v-text-field
                v-model="user.education.grade"
                label="เกรดผลการเรียน"
                type="number"
                step="0.01"
                :rules="[required, gradeRule]"
              />
            </v-col>
            <v-col cols="12" md="4">
              <v-select
                v-model="user.education.level"
                :items="eduLevel"
                label="ระดับชั้นที่เรียน"
                :rules="[required]"
              />
            </v-col>
            <v-col cols="12" md="4">
              <v-text-field
                v-model="user.education.institute"
                label="สถาบันการศึกษา"
                :rules="[required]"
              />
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" md="3">
              <v-text-field v-model="user.address.houseNo" label="บ้านเลขที่" :rules="[required]" />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="user.address.villageNo"
                label="หมู่ที่"
                type="number"
                :rules="[isNumber]"
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field v-model="user.address.alley" label="ตรอก/ซอย" />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field v-model="user.address.road" label="ถนน" />
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" md="3">
              <v-text-field v-model="user.address.subDistrict" label="ตำบล/แขวง" />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field v-model="user.address.district" label="อำเภอ/เขต" :rules="[required]" />
            </v-col>
            <v-col cols="12" md="3">
              <v-autocomplete
                :items="province"
                v-model="user.address.province"
                item-title="name"
                item-value="id"
                label="จังหวัด"
                :rules="[required]"
                return-object
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="user.address.post"
                label="หมายเลขไปรษณีย์"
                :rules="[required]"
              />
            </v-col>
          </v-row>
        </fieldset>
        <fieldset>
          <legend>ที่อยู่สำหรับจัดส่งเอกสารของผู้สมัครผู้รับทุน</legend>
          <v-row>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="recipient.address.houseNo"
                label="บ้านเลขที่"
                :rules="[required]"
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="recipient.address.villageNo"
                label="หมู่ที่"
                type="number"
                :rules="[isNumber]"
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field v-model="recipient.address.alley" label="ตรอก/ซอย" />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field v-model="recipient.address.road" label="ถนน" />
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="recipient.address.subDistrict"
                label="ตำบล/แขวง"
                :rules="[required]"
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="recipient.address.district"
                label="อำเภอ/เขต"
                :rules="[required]"
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-autocomplete
                v-model="recipient.address.province"
                :items="province"
                item-title="name"
                item-value="id"
                label="จังหวัด"
                :rules="[required]"
                return-object
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="recipient.address.post"
                label="หมายเลขไปรษณีย์"
                :rules="[required]"
              />
            </v-col>
          </v-row>
        </fieldset>
        <fieldset>
          <legend>ข้อมูลผู้ปกครอง</legend>

          <v-row>
            <v-col cols="12" md="3">
              <v-select v-model="parent.gender" :items="gender_items" label="คำนำหน้า"></v-select>
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field v-model="parent.firstName" label="ชื่อ" :rules="[required]" />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field v-model="parent.lastName" label="นามสกุล" :rules="[required]" />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="parent.position"
                label="ปัจจุบันดำรงตำแหน่ง"
                :rules="[required]"
              />
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="parent.nationalID"
                label="เลขประจำตัวประชาชน"
                maxlength="13"
                counter
                :rules="[required, isNumber, nationalIdRule]"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="parent.workingPeriod"
                label="ระยะเวลาปฏิบัติงาน"
                :rules="[required]"
              />
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="parent.contact.personalPhone"
                label="เบอร์มือถือส่วนตัว"
                maxlength="10"
                counter
                :rules="[required, phoneRule]"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="parent.contact.workPhone"
                label="เบอร์ที่ทำงาน"
                maxlength="10"
                counter
                :rules="[phoneRule]"
              />
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="parent.affiliation.department"
                label="สังกัด"
                :rules="[required]"
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="parent.affiliation.district"
                label="อำเภอ/เขต"
                :rules="[required]"
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-autocomplete
                v-model="parent.affiliation.province"
                label="จังหวัด"
                :items="province"
                item-title="name"
                item-value="id"
                :rules="[required]"
                return-object
              />
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                v-model="parent.affiliation.post"
                label="หมายเลขไปรษณีย์"
                :rules="[required]"
              />
            </v-col>
          </v-row>
        </fieldset>
        <v-btn class="mt-4" type="submit" block> Preview </v-btn>
      </v-form>
    </v-sheet>
  </v-container>
</template>

<style scoped>
fieldset {
  padding: 16px;
  margin-bottom: 16px;
}
legend {
  padding: 8px 16px;
  color: gray;
}
</style>
