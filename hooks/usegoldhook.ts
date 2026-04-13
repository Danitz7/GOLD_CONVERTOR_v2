"use client";
import { useQuery } from "@tanstack/react-query";
import { getGoldData } from "@/data/goldEndPoint";

export const useGoldPrice = () => {
  return useQuery<number>({
    queryKey: ["gold-price"],
    queryFn: getGoldData,

    refetchInterval: 1 * 60 * 1000, // هر ۱۰ دقیقه یکبار خودکار Fetch می‌کند

    // گزینه‌های پیشنهادی دیگر برای اپلیکیشن‌های مالی:
    refetchIntervalInBackground: true, // حتی اگر تب مرورگر باز نباشد (در پس‌زمینه) آپدیت بماند
    refetchOnWindowFocus: true, // به محض اینکه کاربر دوباره به تب سایت برگشت، قیمت را آپدیت کند
  });
};
