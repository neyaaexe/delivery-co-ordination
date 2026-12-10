require("dotenv").config();
const {PutObjectCommand, DeleteObjectCommand} = require("@aws-sdk/client-s3");
const s3 = require("./config/s3");
const testConnection = async () => {
  const key = "connection-test.txt";
  try {
    await s3.send(
      new PutObjectCommand({
        Bucket: process.env.AWS_S3_BUCKET_NAME,
        Key: key,
        Body: "AWS S3 connection successful"
      })
    );
    console.log("S3 connection successful!");
    await s3.send(
      new DeleteObjectCommand({
        Bucket: process.env.AWS_S3_BUCKET_NAME,
        Key: key
      })
    );
    console.log("Test file deleted successfully!");
  } catch (error) {
    console.error("S3 connection failed:", error);
  }
};
console.log("Access Key length:", process.env.AWS_ACCESS_KEY_ID?.length);
console.log("Secret Key length:", process.env.AWS_SECRET_ACCESS_KEY?.length);
console.log("Access Key starts with AKIA:", process.env.AWS_ACCESS_KEY_ID?.startsWith("AKIA"));
console.log("Secret Key has whitespace:", /\s/.test(process.env.AWS_SECRET_ACCESS_KEY || ""));
testConnection();