// src/utils/dateHelper.js

export const formatDate = (isoString) => {
  if (!isoString) return "";
  
  const date = new Date(isoString);
  
  // تنظیمات برای خروجی مثل: 24 Sep 2025
 const options = { 
    day: 'numeric', 
    month: 'short', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false // برای فرمت ۲۴ ساعته (بین‌المللی‌تر)
  };

  
  return date.toLocaleDateString('en-GB', options); 
};
