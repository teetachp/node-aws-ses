const { SESClient, SendEmailCommand } = require("@aws-sdk/client-ses");

// ==== ใส่ค่า AWS และอีเมลตรงนี้ ====
const AWS_REGION = "ap-southeast-1";
const AWS_ACCESS_KEY_ID = "";
const AWS_SECRET_ACCESS_KEY = "";
const SENDER_EMAIL = "noreply@ischchop.net"; // ต้องมาจาก domain ที่ verify แล้ว
const RECIPIENT_EMAIL = "teetach.1@gmail.com";   // ใครก็ได้ (ถ้าออกจาก sandbox แล้ว)
// =============================    ========

// สร้าง SES client
const client = new SESClient({
  region: AWS_REGION,
  credentials: {
    accessKeyId: AWS_ACCESS_KEY_ID,
    secretAccessKey: AWS_SECRET_ACCESS_KEY
  }
});

// ตั้งค่าการส่งอีเมล
const emailParams = {
  Source: SENDER_EMAIL,
  Destination: {
    ToAddresses: [RECIPIENT_EMAIL],
  },
  Message: {
    Subject: {
      Data: "ทดสอบส่งอีเมลจาก Node.js",
      Charset: "UTF-8"
    },
    Body: {
      Html: {
        Data: `
          <h1>🚀 Hello from AWS SESSSSS!</h1>
          <p>อีเมลนี้ส่งจาก <b>${SENDER_EMAIL}</b> ไปยัง <b>${RECIPIENT_EMAIL}</b> โดยใช้ Node.js + AWS SDK</p>
        `,
        Charset: "UTF-8"
      },
      Text: {
        Data: "Hello from AWS SES via Node.js!",
        Charset: "UTF-8"
      }
    }
  }
};

// ฟังก์ชันส่งอีเมล
async function sendEmail() {
  try {
    const command = new SendEmailCommand(emailParams);
    const response = await client.send(command);
    console.log("Message Sent success");
    console.log("Message ID:", response.MessageId);
  } catch (err) {
    console.error("Message Sent fail:", err);
  }
}

sendEmail();
