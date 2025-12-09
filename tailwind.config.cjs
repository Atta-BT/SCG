module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      // 1. เพิ่มสี slate-850 (Code React ใช้สีนี้ไล่เฉด แต่ Tailwind ปกติไม่มี)
      colors: {
        slate: {
          850: '#1e293b', // ค่าสีที่เข้มกว่า 800 แต่อ่อนกว่า 900
        },
      },
    },
  },
  plugins: [
    // 2. เพิ่ม Plugin สำหรับหน่วงเวลา Animation (เพื่อให้วงกลมหมุนไม่พร้อมกัน)
    function ({ addUtilities }) {
      const newUtilities = {
        '.animation-delay-150': {
          'animation-delay': '150ms',
        },
        '.animation-delay-300': {
          'animation-delay': '300ms',
        },
        '.animation-delay-500': {
          'animation-delay': '500ms',
        },
        '.animation-delay-1000': {
          'animation-delay': '1000ms',
        },
      }
      addUtilities(newUtilities)
    },
  ],
}