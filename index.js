const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

function calculateBMI(weight,height,unit) {
    let heightturncm = height;
    if (unit === "m") {
        heightturncm = height * 100;
    }

    if (weight <= 0 || heightturncm <=0) {
        return{error: "ตัวเลขผิดพลาด"}
    }

    const bmi = weight / ((heightturncm / 100) ** 2);

    if (bmi < 18.5) {
        result = "You are Underweight.";
    } else if (bmi < 25) {
        result = "You are Normal.";
    } else if (bmi < 30) {
        result = "You are Overweight.";
    } else if (bmi < 35) {
        result = "You are Obese.";
    } else {
        result = "You are Extremely Obese.";
    }
    return {
        value: bmi.toFixed(2),
        type: result
    }
}

app.get('/', (req, res) => {
    let w = req.query.w;
    let h = req.query.h;
    let u = req.query.u;

    if (!w || !h || !u) {
        return res.json({ error: "กรอกข้อมูลให้ครบ" });
    }

    if (isNaN(Number(w)) || isNaN(Number(h))) {
        return res.json({ error: "Weight , height ต้องเป็นตัวเลขเท่านั้น" });
    }

    if (u !== "cm" && u !== "m") {
        return res.json({ error: "หน่วยไม่ถูกต้อง" });
    }

    let calculation = calculateBMI(Number(w), Number(h),u);

    if (calculation.error) {
        return res.json({ error: calculation.error });
    } else {
        return res.json({ 
            bmi: calculation.value,
            type: calculation.type
        });
    }
});

app.listen(3001, () => {
  console.log('PORT 3001 !*^*!');
});