import crypto from "crypto";

export const generateAccountNumber = (customerCode) => {
  const codeStr = String(customerCode);
  console.log("code",codeStr);
  const requiredRandomLength = Math.max(1, 16 - codeStr.length);
  
  // Generates enough random digits to make the total length exactly 16
  const min = Math.pow(10, requiredRandomLength - 1);
  const max = Math.pow(10, requiredRandomLength) - 1;
  const randomDigits = crypto.randomInt(min, max).toString();

  return `${codeStr}${randomDigits}`.slice(0, 16);
};