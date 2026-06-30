function calculateBMI(weight, heightCm) {
  if (weight <= 0 || heightCm <= 0) return 0;
  const heightMeters = heightCm / 100; 
  const bmi = weight / (heightMeters * heightMeters);
  return parseFloat(bmi.toFixed(2));
}

function averageBMI(bmiList) {
  if (bmiList.length === 0) return 0;
  const sum = bmiList.reduce((acc, val) => acc + val, 0);
  const avg = sum / bmiList.length;
  return parseFloat(avg.toFixed(2));
}

function getBMICategory(bmi) {
  if (bmi >= 30) return 'อ้วนมาก / โรคอ้วนระดับ 2';
  if (bmi >= 25) return 'อ้วน / โรคอ้วนระดับ 1';
  if (bmi >= 23) return 'น้ำหนักเกิน (ท้วม)';
  if (bmi >= 18.5) return 'น้ำหนักปกติ (สุขภาพดี)';
  return 'น้ำหนักน้อยเกินไป (ผอม)';
}

// ตรงนี้สำคัญมาก! ต้อง Export ชื่อฟังก์ชันใหม่เหล่านี้ออกไป
module.exports = { calculateBMI, averageBMI, getBMICategory };