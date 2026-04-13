import mongoose from "mongoose";

// گرفتن آدرس از فایل .env
const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable inside .env",
  );
}

// تعریف یک کش گلوبال برای جلوگیری از ساخت کانکشن‌های تکراری در زمان توسعه (Next.js)
let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

export async function connectDB() {
  // اگر کانکشن از قبل وجود داشت، همون رو برگردون
  if (cached.conn) {
    return cached.conn;
  }

  // اگر در حال اتصال نبود، یک اتصال جدید بساز
  if (!cached.promise) {
    const opts = {
      bufferCommands: false, // جلوگیری از باگ‌های تایم‌اوت مونگوز
    };

    cached.promise = mongoose
      .connect(MONGODB_URI, opts)
      .then((mongooseInstance) => {
        console.log("🔥 Successfully connected to MongoDB via Docker!");
        return mongooseInstance;
      });
  }

  // منتظر بمان تا اتصال کامل شود و آن را در کش ذخیره کن
  cached.conn = await cached.promise;
  return cached.conn;
}
