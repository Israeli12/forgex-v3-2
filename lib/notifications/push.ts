export async function sendPushNotification(userId: string, title: string, body: string) {
  console.log(`Push notification for ${userId}: ${title} - ${body}`);
}
