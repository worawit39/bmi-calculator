// import ฟังก์ชัน BMI ที่ต้องการทดสอบ
const { calculateBMI, averageBMI, getBMICategory } = require('../src/utils/calculator');

// test() รับ 2 argument:
//   1. ชื่อ Test (อธิบายว่าทดสอบอะไร)
//   2. ฟังก์ชัน callback ที่มีโค้ด test

test('calculateBMI: น้ำหนัก 70 กก. ส่วนสูง 175 ซม. ค่า BMI ต้องได้ประมาณ 22.86', () => {
  expect(calculateBMI(70, 175)).toBe(22.86);
});

test('calculateBMI: ถ้าน้ำหนักหรือส่วนสูงเป็น 0 ต้องได้ค่าเป็น 0', () => {
  expect(calculateBMI(0, 170)).toBe(0);
  expect(calculateBMI(50, 0)).toBe(0);
});

test('averageBMI: ค่า BMI [22.5, 24.0, 26.1] ต้องได้ค่าเฉลี่ย 24.2', () => {
  expect(averageBMI([22.5, 24.0, 26.1])).toBe(24.2);
});

test('averageBMI: array ว่างต้องได้ 0', () => {
  expect(averageBMI([])).toBe(0);
});

test('getBMICategory: BMI 32 ต้องได้ อ้วนมาก / โรคอ้วนระดับ 2', () => {
  expect(getBMICategory(32)).toBe('อ้วนมาก / โรคอ้วนระดับ 2');
});

test('getBMICategory: BMI 24 ต้องได้ น้ำหนักเกิน (ท้วม)', () => {
  expect(getBMICategory(24)).toBe('น้ำหนักเกิน (ท้วม)');
});

test('getBMICategory: BMI 21.5 ต้องได้ น้ำหนักปกติ (สุขภาพดี)', () => {
  expect(getBMICategory(21.5)).toBe('น้ำหนักปกติ (สุขภาพดี)');
});

test('getBMICategory: BMI 16 ต้องได้ น้ำหนักน้อยเกินไป (ผอม)', () => {
  expect(getBMICategory(16)).toBe('น้ำหนักน้อยเกินไป (ผอม)');
});