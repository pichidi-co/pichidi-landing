// components/HeroSection/HeroDescription.tsx
import React from "react";

const HeroDescription: React.FC = () => {
  return (
    <div className="text-right rtl space-y-3 sm:space-y-4 px-2 sm:px-4 md:px-0">
      {/* تاتیتل */}
      <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-gray-700 dark:text-gray-300 max-w-2xl mx-auto md:mx-0">
        حضور و غیاب بدون دستگاه، با لوکیشن و وای‌فای.{" "}
      </h2>

      {/* توضیحات */}
      <div className="space-y-1.5 sm:space-y-2 mt-2 sm:mt-4">
        <p className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto md:mx-0 leading-relaxed">
          نیروهات با گوشی‌شون ورود و خروج رو ثبت می‌کنن؛ فقط وقتی تو محدوده کار باشن یا به وای‌فای شرکت وصل باشن.
        </p>
        <p className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto md:mx-0 leading-relaxed">
          دستیار هوش مصنوعی پیچیدی داده‌ها رو تحلیل می‌کنه و کارهایی که قبلاً دستی انجام می‌دادی رو خودش انجام می‌ده.
        </p>
       
      </div>
    </div>
  );
};

export default HeroDescription;