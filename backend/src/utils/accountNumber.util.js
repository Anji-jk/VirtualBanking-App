import crypto from "crypto";

export const generateAccountNumber = (customerCode) => {
    const randomSuffix = crypto.randomInt(10, 99);
    return `${customerCode}${randomSuffix}`.slice(0, 16);
}