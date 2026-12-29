# 5-maktab sayti

## 1. Telegram bot
1. @BotFather -> /newbot -> nom bering -> TOKEN ni oling.
2. O'z botingizni oching va /start bosing.
3. Brauzerda https://api.telegram.org/bot<TOKEN>/getUpdates ni oching, "chat":{"id":...} raqami CHAT_ID.
Tokenni kodga yoki GitHub'ga yozmang.

## 2. GitHub
github.com -> New repository -> "uploading an existing file" -> papka ICHIDAGI hamma fayllarni yuklang
(index.html va api papkasi eng yuqorida tursin). Fayllar 100 tadan kam, bir martada yuklanadi.

## 3. Vercel
vercel.com -> Add New -> Project -> repozitoriyni tanlang.
Environment Variables: BOT_TOKEN va CHAT_ID -> Deploy.
Keyin o'zgartirsangiz, Redeploy qiling.

Forma faqat Vercel'da ishlaydi (index.html ni kompyuterda ochganda xabar ketmaydi).
