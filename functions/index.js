const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { getMessaging } = require("firebase-admin/messaging");

initializeApp();

exports.sendNoticePush = onDocumentCreated("notifications/{noticeId}", async (event) => {
  const notice = event.data?.data();
  if (!notice?.message) return;

  const title = "CRIC EXCHANGE WORLD";
  const body = String(notice.message).slice(0, 500);
  const tokenSnapshot = await getFirestore().collectionGroup("fcmTokens").get();
  const tokens = [...new Set(tokenSnapshot.docs
    .map((doc) => doc.get("token"))
    .filter((token) => typeof token === "string" && token.length > 0))];

  for (let i = 0; i < tokens.length; i += 500) {
    const batch = tokens.slice(i, i + 500);
    if (!batch.length) continue;
    const result = await getMessaging().sendEachForMulticast({
      tokens: batch,
      notification: { title, body },
      data: { url: "/" }
    });

    const invalid = [];
    result.responses.forEach((response, index) => {
      const code = response.error?.code;
      if (code === "messaging/registration-token-not-registered" ||
          code === "messaging/invalid-registration-token") {
        invalid.push(batch[index]);
      }
    });
    if (invalid.length) {
      const docs = await Promise.all(invalid.map((token) =>
        getFirestore().collectionGroup("fcmTokens").where("token", "==", token).get()
      ));
      const batchWriter = getFirestore().batch();
      docs.flatMap((snap) => snap.docs).forEach((doc) => batchWriter.delete(doc.ref));
      await batchWriter.commit();
    }
  }
});
