const phoneNumber = '919723170823';
const message = "Hello Gyanova, I'd like to book a visit to your center.";
const encodedMessage = encodeURIComponent(message).replace(/'/g, '%27');

export const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
