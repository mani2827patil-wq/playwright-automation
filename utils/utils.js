
 export default function generateRandomEmail() {
        const random = Math.random().toString(36).substring(2, 10);
        const registerEmail = `user_${random}@example.com`;
        return registerEmail;
    }