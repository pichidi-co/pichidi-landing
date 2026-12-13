import { FooterColumn, SocialLink } from "@/components/types/footer";

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "نرم‌افزار",
    links: [
      { text: "امکانات حضور و غیاب", href: "/#features" },
      { text: "ثبت با لوکیشن و وای‌فای", href: "/#location" },
      { text: "دستیار هوش مصنوعی", href: "/#ai" },
      { text: "راه‌اندازی", href: "/#how" },
    ],
  },
  {
    title: "دسترسی سریع",
    links: [
      { text: "تعرفه‌های ماهانه", href: "/#pricing" },
      { text: "پرسش‌های متداول", href: "/#faq" },
      { text: "اپلیکیشن", href: "/#demo" },
      { text: "مقایسه با دستگاه", href: "/#compare" },
      { text: "تماس با ما", href: "tel:09136900677" },
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    icon: "/icons/social/FaceBook.svg",
    href: "",
    label: "فیسبوک",
  },
  {
    icon: "/icons/social/Telegram.svg",
    href: "",
    label: "تلگرام",
  },

  {
    icon: "/icons/social/Instagram.svg",
    href: "",
    label: "اینستاگرام",
  },
];

export const FOOTER_TEXT = {
  brand: "پیچیدی",
  phone: "09136900677",
  copyright:
    "کلیه حقوق مادی و معنوی وب‌سایت و نرم‌افزار پیچیدی محفوظ است.",
};
