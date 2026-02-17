import pdfMake, { fonts } from 'pdfmake/build/pdfmake'
import pdfFonts from '@/assets/fonts/th-sarabun' // must export { pdfMake: { vfs: {...} } }
import logo from '@/assets/images/image.json'

export function DocDef(user: any, parent: any, recipient: any) {
  function formatId(id: any) {
    return id.replace(/^(\d{1})(\d{4})(\d{5})(\d{2})(\d{1})$/, '$1-$2-$3-$4-$5')
  }

  function formatPhone(id: any) {
    return id.replace(/^(\d{3})(\d{3})(\d{4})$/, '$1-$2-$3')
  }

  ;(pdfMake as any).vfs = pdfFonts
  // (pdfMake as any).vfs = pdfFonts.pdfMake.vfs;

  const date = new Date(user.dob)
  const current = new Date()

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

  const paragraph = 32
  const marginSize = 75

  return {
    pageSize: 'A4',
    pageMargins: [marginSize, marginSize, marginSize, marginSize],
    defaultStyle: {
      font: 'THSarabunIT9',
      fontSize: 16,
      lineHeight: 1.1,
      columnGap: 10,
    },
    content: [
      {
        image: logo.logo,
        width: 75,
        absolutePosition: { x: 15, y: 15 },
      },
      {
        text: [
          { text: ['โครงการเยาวชนแถวหน้า ครั้งที่ ', { text: '12\n', font: 'Roboto' }] },
          'ผลการเรียนดีเด่น และผลงานคลิปสั้น\n',
          'หัวข้อ “พัฒนาอย่างก้าวกระโดด ด้วย Ai เพื่อพัฒนาชีวิตอย่างยั่งยืนในอนาคต”',
        ],
        bold: true,
        fontSize: 18,
        alignment: 'center',
        // lineHeight: 1.8,
      },
      {
        text: [
          { width: '*', text: 'วันที่' },
          {
            width: '*',
            text: ` ${current.toLocaleDateString('th-TH', {
              day: '2-digit',
              month: 'long',
            })} `,
            bold: true,
            font: 'Roboto',
          },
          { width: '*', text: 'พ.ศ. ' },
          {
            width: '*',
            text: `${
              current
                .toLocaleDateString('th-TH', {
                  year: 'numeric',
                })
                .split(' ')[1]
            } `,
            bold: true,
            font: 'Roboto',
          },
        ],
        alignment: 'right',
        margin: [0, 15, 0, 15],
      },
      {
        columns: [
          {
            margin: [paragraph, 0, 0, 0],
            text: [
              { width: '*', text: 'ชื่อ-นามสกุล ' },
              { text: `${user.gender}${user.firstName} ${user.lastName}`, bold: true },
            ],
          },
          {
            text: [
              { width: '*', text: 'เลขประจำตัวประชาชน ' },
              { text: `${formatId(user.nationalID)}`, bold: true, font: 'Roboto' },
            ],
          },
        ],
      },
      {
        columns: [
          {
            text: [
              'วัน/เดือน/ปีพ.ศ. เกิด ',
              {
                text: ` ${date.toLocaleDateString('en-GB', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                })}`,
                bold: true,
                font: 'Roboto',
              },
            ],
          },
          {
            text: [
              'อายุ ',
              { text: `${user.age}`, bold: true, font: 'Roboto' },
              ' ปี (นับตาม พ.ศ. เกิด)',
            ],
          },
        ],
      },
      {
        columns: [
          {
            width: 'auto',
            text: [
              { text: 'เกรดผลการเรียน ' },
              { text: `${user.education.grade}`, bold: true, font: 'Roboto' },
            ],
          },
          {
            width: 'auto',
            text: [
              { text: 'ระดับชั้นที่เรียน ' },
              { text: `${user.education.level}`, bold: true, font: 'Roboto' },
            ],
          },
          {
            width: '*',
            text: [
              { text: 'ชื่อสถาบันการศึกษา ' },
              { text: `${user.education.institute}`, bold: true },
            ],
          },
        ],
      },

      {
        stack: [
          {
            columns: [
              {
                width: 220,
                text: 'ที่อยู่ตามภูมิลำเนาของผู้สมัครผู้รับทุน ',
                margin: [paragraph, 0, 0, 0],
              },
              {
                width: 150,
                stack: [
                  {
                    text: [
                      'บ้านเลขที่ ',
                      { text: user.address.houseNo, bold: true, font: 'Roboto' },
                    ],
                  },
                ],
              },
              {
                width: 100,
                stack: [
                  {
                    text: [
                      'หมู่ที่ ',
                      { text: user.address.villageNo || '-', bold: true, font: 'Roboto' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            columns: [
              {
                width: 220,
                stack: [
                  { text: [{ text: 'ตรอก/ซอย ' }, { text: user.address.alley, bold: true }] },
                ],
              },
              {
                width: 100,
                stack: [{ text: [{ text: 'ถนน ' }, { text: user.address.road, bold: true }] }],
              },
            ],
          },
        ],
      },
      {
        columns: [
          {
            text: [
              'ตำบล/แขวง ',
              { text: ` ${user.address.subDistrict}`, bold: true, width: 'auto' },
            ],
            width: 'auto',
          },
          {
            text: ['อำเภอ/เขต ', { text: ` ${user.address.district}`, bold: true, width: 'auto' }],
            width: 'auto',
          },
          {
            text: [
              { text: 'จังหวัด ', width: 'auto' },
              { text: ` ${user.address.province} `, bold: true },
              { text: `${user.address.post}`, bold: true, font: 'Roboto' },
            ],
          },
        ],
      },
      {
        stack: [
          {
            columns: [
              {
                width: 220,
                text: 'ที่อยู่สำหรับจัดส่งเอกสารของผู้สมัครผู้รับทุน ',
                margin: [paragraph, 0, 0, 0],
              },
              {
                width: 150,
                stack: [
                  {
                    text: [
                      'บ้านเลขที่ ',
                      { text: recipient.address.houseNo, bold: true, font: 'Roboto' },
                    ],
                  },
                ],
              },
              {
                width: 100,
                stack: [
                  {
                    text: [
                      'หมู่ที่ ',
                      { text: recipient.address.villageNo || '-', bold: true, font: 'Roboto' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            columns: [
              {
                width: 220,
                stack: [
                  { text: [{ text: 'ตรอก/ซอย ' }, { text: recipient.address.alley, bold: true }] },
                ],
              },
              {
                width: 100,
                stack: [{ text: [{ text: 'ถนน ' }, { text: recipient.address.road, bold: true }] }],
              },
            ],
          },
        ],
      },
      {
        columns: [
          { width: 'auto', text: 'ตำบล/แขวง ' },
          { text: `${recipient.address.subDistrict}`, bold: true, width: 'auto' },
          { width: 'auto', text: 'อำเภอ/เขต ' },
          { text: `${recipient.address.district}`, bold: true, width: 'auto' },
          {
            text: [
              { text: 'จังหวัด ', width: 'auto' },
              { text: ` ${recipient.address.province} `, bold: true, width: 'auto' },
              { text: `${recipient.address.post}`, bold: true, width: 'auto', font: 'Roboto' },
            ],
          },
        ],
      },

      // ---------------- ข้อมูลผู้ปกครอง ----------------

      {
        width: 'auto',
        text: 'ข้อมูลของบิดาหรือมารดา (บุคลากรประเภทข้าราชการ ลูกจ้างประจำ พนักงานราชการ',
        margin: [paragraph, -18, 0, 0],
        lineHeight: 1.2,
      },
      {
        width: 'auto',
        text: 'สมาชิกกองอาสารักษาดินแดน กำนัน ผู้ใหญ่บ้าน และลูกจ้างเหมาบริการ ที่ปฏิบัติงานติดต่อกันมาแล้วไม่น้อยกว่า 1 ปี นับถึงวันปิดรับสมัครของกรมการปกครอง)',
        lineHeight: 1.2,
      },

      {
        columns: [
          { width: '*', text: 'ชื่อ-สกุล' },
          { text: `${parent.gender}${parent.firstName} ${parent.lastName}`, bold: true },
          { width: '*', text: ' เลขประจำตัวประชาชน ' },
          { text: `${formatId(parent.nationalID)}`, bold: true, font: 'Roboto' },
        ],
      },
      {
        columns: [
          { width: '*', text: 'ปัจจุบันดำรงตำแหน่ง' },
          { text: `${parent.position}`, bold: true },
          { width: '*', text: ' ระยะเวลาปฏิบัติงาน' },
          { text: `${parent.workingPeriod}`, bold: true, font: 'Roboto' },
        ],
      },
      {
        columns: [
          { width: 'auto', text: 'โทรศัพท์มือถือ (ส่วนตัว)' },
          { text: `${formatPhone(parent.contact.personalPhone)}`, bold: true, font: 'Roboto' },
          { width: 'auto', text: ' โทรศัพท์ (ที่ทำงาน)' },
          { text: `${formatPhone(parent.contact.workPhone)}`, bold: true, font: 'Roboto' },
        ],
      },
      {
        columns: [
          { width: 'auto', text: 'สังกัด ' },
          { text: `${parent.affiliation.department}`, bold: true, width: 'auto' },
          { width: 'auto', text: 'อำเภอ/เขต ' },
          { text: `${parent.affiliation.district}`, bold: true, width: 'auto' },
          {
            text: [
              { text: 'จังหวัด ', width: 'auto' },
              { text: ` ${parent.affiliation.province} `, bold: true, width: 'auto' },
              { text: `${parent.affiliation.post}`, bold: true, width: 'auto', font: 'Roboto' },
            ],
          },
        ],
      },
      {
        columns: [
          { width: 'auto', text: 'ประสงค์สมัครและส่งผลงานประกวดประเภท' },
          { width: 'auto', text: 'ผลการเรียนดีเด่น', bold: true },
          { width: '*', text: 'เกรดเฉลี่ยสะสม' },
          { text: `${user.education.grade}`, bold: true, font: 'Roboto' },
        ],
        margin: [0, -18, 0, 0],
      },
      {
        text: [
          '\n\n\nลายมือชื่อ ............................................ ผู้สมัคร\n',
          `(${user.gender}${user.firstName} ${user.lastName})\n\n`,
        ],
        alignment: 'center',
        bold: true,
      },
      {
        text: [
          'ลายมือชื่อ ................................................ เจ้าหน้าที่ผู้รับคำขอ\n',
          '(นางสาวเจ้าหน้าที่ ทดสอบ)\n',
          'เจ้าหน้าที่อำเภอ',
        ],
        alignment: 'center',
        margin: [38, 0, 0, 0],
        bold: true,
      },
    ],
  }
}
