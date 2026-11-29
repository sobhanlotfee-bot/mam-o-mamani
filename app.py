import os
import logging
import requests
from flask import Flask, render_template, request, abort

app = Flask(__name__)
logging.basicConfig(level=logging.INFO)

TELEGRAM_TOKEN = os.getenv("TELEGRAM_BOT_TOKEN", "")
WEBHOOK_SECRET = os.getenv("TELEGRAM_WEBHOOK_SECRET", "")
SITE_URL = "https://mam-o-mamani.onrender.com"
TELEGRAM_API = f"https://api.telegram.org/bot{TELEGRAM_TOKEN}" if TELEGRAM_TOKEN else ""

# Lightweight per-chat progress. Render's free service may restart, clearing this state.
challenge_state = {}
last_update_id = 0


def telegram_call(method, payload):
    if not TELEGRAM_API:
        logging.error("TELEGRAM_BOT_TOKEN is not configured")
        return None
    try:
        response = requests.post(f"{TELEGRAM_API}/{method}", json=payload, timeout=15)
        response.raise_for_status()
        return response.json()
    except requests.HTTPError as exc:
        # Never log the request URL: it contains the bot token.
        response = exc.response
        if response is not None:
            logging.error("Telegram API returned HTTP %s: %s", response.status_code, response.text[:500])
        else:
            logging.error("Telegram API returned an HTTP error")
        return None
    except requests.RequestException as exc:
        # Exception messages can contain the secret Telegram API URL.
        logging.error("Telegram API network request failed (%s)", type(exc).__name__)
        return None


def register_telegram_webhook():
    """Register this service as the bot webhook on startup, without exposing secrets."""
    if not TELEGRAM_API:
        logging.warning("Telegram webhook not registered: bot token is missing")
        return
    payload = {
        "url": f"{SITE_URL}/telegram-webhook",
        "allowed_updates": ["message", "callback_query"],
    }
    if WEBHOOK_SECRET:
        payload["secret_token"] = WEBHOOK_SECRET
    result = telegram_call("setWebhook", payload)
    if result and result.get("ok"):
        logging.info("Telegram webhook registered successfully")
    else:
        logging.error("Telegram webhook registration did not succeed")


register_telegram_webhook()


def send_message(chat_id, text, keyboard=None):
    payload = {"chat_id": chat_id, "text": text}
    if keyboard:
        payload["reply_markup"] = {"inline_keyboard": keyboard}
    return telegram_call("sendMessage", payload)


def edit_message(chat_id, message_id, text, keyboard=None):
    payload = {"chat_id": chat_id, "message_id": message_id, "text": text}
    if keyboard:
        payload["reply_markup"] = {"inline_keyboard": keyboard}
    return telegram_call("editMessageText", payload)


def answer_callback(callback_id, text=""):
    return telegram_call("answerCallbackQuery", {"callback_query_id": callback_id, "text": text})


def start_challenge(chat_id, message_id=None):
    challenge_state[chat_id] = 0
    text = (
        "سلام! 💗 به چالش کوچولوی «دو فرشته‌ی من» خوش اومدی.\n"
        "برای رسیدن به هدیه، سه مرحله‌ی کوتاه رو پشت سر بذار. آماده‌ای؟"
    )
    keyboard = [[{"text": "شروع چالش 🌷", "callback_data": "begin"}]]
    if message_id:
        edit_message(chat_id, message_id, text, keyboard)
    else:
        send_message(chat_id, text, keyboard)


def ask_stage(chat_id, stage, message_id=None):
    challenge_state[chat_id] = stage
    if stage == 1:
        text = (
            "مرحله‌ی اول 🧠 | آزمایش سه کلید\\n"
            "بیرون اتاقی سه کلید وجود دارد و داخل اتاق فقط یک لامپ خاموش است. "
            "فقط یک‌بار اجازه داری وارد اتاق شوی. چطور می‌فهمی کدام کلید لامپ را روشن می‌کند؟"
        )
        keyboard = [
            [{"text": "یکی را چند دقیقه روشن می‌گذارم، خاموش می‌کنم؛ دومی را روشن می‌کنم و وارد می‌شوم", "callback_data": "s1:yes"}],
            [{"text": "هر سه کلید را هم‌زمان روشن می‌کنم", "callback_data": "s1:no1"}],
            [{"text": "هر کلید را یک‌بار سریع می‌زنم و وارد می‌شوم", "callback_data": "s1:no2"}],
        ]
    elif stage == 2:
        text = (
            "مرحله‌ی دوم 🔢 | الگوی پنهان\\n"
            "عدد بعدی این دنباله چیست؟\\n"
            "۲، ۶، ۱۲، ۲۰، ۳۰، ؟"
        )
        keyboard = [
            [{"text": "۳۶", "callback_data": "s2:no1"}, {"text": "۴۰", "callback_data": "s2:no2"}],
            [{"text": "۴۲", "callback_data": "s2:yes"}, {"text": "۴۸", "callback_data": "s2:no3"}],
        ]
    else:
        text = (
            "مرحله‌ی سوم 🔐 | جعبه‌های اشتباه\\n"
            "سه جعبه داری: یکی فقط سیب، یکی فقط پرتقال و یکی ترکیبی از هر دو. "
            "روی جعبه‌ها نوشته شده «سیب»، «پرتقال» و «مخلوط»، اما هر سه برچسب اشتباه‌اند. "
            "با بیرون آوردن فقط یک میوه از یک جعبه، از کدام جعبه باید برداری تا بتوانی برچسب هر سه را درست کنی؟"
        )
        keyboard = [
            [{"text": "جعبه‌ی «سیب»", "callback_data": "s3:no1"}, {"text": "جعبه‌ی «پرتقال»", "callback_data": "s3:no2"}],
            [{"text": "جعبه‌ی «مخلوط»", "callback_data": "s3:yes"}],
        ]
    if message_id:
        edit_message(chat_id, message_id, text, keyboard)
    else:
        send_message(chat_id, text, keyboard)


def handle_callback(callback):
    callback_id = callback.get("id")
    data = callback.get("data", "")
    message = callback.get("message") or {}
    chat_id = (message.get("chat") or {}).get("id")
    message_id = message.get("message_id")
    if not chat_id:
        answer_callback(callback_id)
        return

    if data == "begin":
        answer_callback(callback_id, "بزن بریم! 🌷")
        ask_stage(chat_id, 1, message_id)
        return

    if data in ("s1:yes", "s2:yes", "s3:yes"):
        stage = int(data[1])
        if challenge_state.get(chat_id) != stage:
            answer_callback(callback_id, "این مرحله الان فعال نیست؛ از /start شروع کن.")
            return
        answer_callback(callback_id, "آفرین! جواب درست بود 💗")
        if stage < 3:
            ask_stage(chat_id, stage + 1, message_id)
        else:
            challenge_state[chat_id] = 4
            edit_message(
                chat_id,
                message_id,
                "🎉 آفرین! هر سه مرحله رو با موفقیت گذروندی.\n"
                "حالا هدیه‌ی کوچولوت آماده‌ست؛ با عشق وارد شو! 💗\n\n" + SITE_URL,
                [[{"text": "باز کردن سایت دو فرشته‌ی من 💞", "url": SITE_URL}]],
            )
        return

    if data.startswith(("s1:", "s2:", "s3:")):
        stage = int(data[1])
        if challenge_state.get(chat_id) != stage:
            answer_callback(callback_id, "این مرحله الان فعال نیست؛ از /start شروع کن.")
            return
        answer_callback(callback_id, "این یکی درست نبود؛ یه بار دیگه امتحان کن 😊")
        ask_stage(chat_id, stage, message_id)
        return

    answer_callback(callback_id)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/telegram-webhook", methods=["POST"])
def telegram_webhook():
    global last_update_id
    if WEBHOOK_SECRET:
        supplied_secret = request.headers.get("X-Telegram-Bot-Api-Secret-Token", "")
        if supplied_secret != WEBHOOK_SECRET:
            abort(403)
    update = request.get_json(silent=True) or {}
    update_id = update.get("update_id")
    if isinstance(update_id, int):
        if update_id <= last_update_id:
            return "ok"
        last_update_id = update_id

    message = update.get("message") or {}
    if message:
        chat_id = (message.get("chat") or {}).get("id")
        text = (message.get("text") or "").strip()
        if chat_id and (text.startswith("/start") or text.startswith("/restart")):
            start_challenge(chat_id)
        elif chat_id and text.startswith("/help"):
            send_message(chat_id, "برای شروع یا تکرار چالش، دستور /start رو بفرست. 💗")
    callback = update.get("callback_query")
    if callback:
        handle_callback(callback)
    return "ok"


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "5000")))
