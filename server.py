"""Peluncur lokal DompetKost. Memerlukan Python 3."""
import getpass
import json
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
import webbrowser

ROOT = Path(__file__).resolve().parent
PORT = 8765
KEY = ""
MODEL = os.environ.get("OPENAI_MODEL", "gpt-6.3-astra")
FILES = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/index.html": ("index.html", "text/html; charset=utf-8"),
    "/style.css": ("style.css", "text/css; charset=utf-8"),
    "/app.js": ("app.js", "text/javascript; charset=utf-8"),
    "/sw.js": ("sw.js", "text/javascript; charset=utf-8"),
    "/manifest.webmanifest": ("manifest.webmanifest", "application/manifest+json"),
    "/icons/icon-192.png": ("icons/icon-192.png", "image/png"),
    "/icons/icon-512.png": ("icons/icon-512.png", "image/png"),
    "/icons/maskable-512.png": ("icons/maskable-512.png", "image/png"),
}


def ask_openai(question, context):
    payload = {
        "model": MODEL,
        "store": False,
        "instructions": (
            "Anda adalah asisten anggaran pribadi untuk anak kos. Jawab singkat dan jelas "
            "dalam bahasa Indonesia. Gunakan angka dari ringkasan yang diberikan, jelaskan "
            "asumsi jika perlu, dan beri saran penghematan yang praktis. Jangan mengaku "
            "telah mengubah data. Hindari saran investasi spesifik. Jika data kurang, "
            "jelaskan informasi yang dibutuhkan."
        ),
        "input": json.dumps({"pertanyaan": question, "ringkasan": context}, ensure_ascii=False),
        "max_output_tokens": 700,
    }
    request = Request(
        "https://api.openai.com/v1/responses",
        data=json.dumps(payload).encode("utf-8"),
        headers={"Authorization": "Bearer " + KEY, "Content-Type": "application/json"},
        method="POST",
    )
    with urlopen(request, timeout=60) as response:
        data = json.load(response)
    return "\n".join(
        part["text"]
        for item in data.get("output", [])
        if item.get("type") == "message"
        for part in item.get("content", [])
        if part.get("type") == "output_text" and isinstance(part.get("text"), str)
    ).strip()


class Handler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

    def send_body(self, status, data, content_type):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def send_json(self, status, obj):
        self.send_body(status, json.dumps(obj, ensure_ascii=False).encode("utf-8"),
                       "application/json; charset=utf-8")

    def do_GET(self):
        path = self.path.split("?", 1)[0]
        if path == "/api/status":
            self.send_json(200, {"ai": bool(KEY)})
        elif path in FILES:
            filename, mime = FILES[path]
            self.send_body(200, (ROOT / filename).read_bytes(), mime)
        else:
            self.send_json(404, {"error": "Halaman tidak ditemukan."})

    def do_POST(self):
        if self.path != "/api/ask" or not KEY:
            self.send_json(404, {"error": "AI belum tersedia."})
            return
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 16000:
                raise ValueError("Ukuran tidak sesuai")
            data = json.loads(self.rfile.read(size))
            question = data["question"]
            context = data["context"]
            if not isinstance(question, str) or not 0 < len(question) <= 1500 or not isinstance(context, dict):
                raise ValueError("Pesan tidak sesuai")
        except (ValueError, KeyError, TypeError):
            self.send_json(400, {"error": "Pesan tidak sesuai."})
            return
        try:
            answer = ask_openai(question, context)
            if not answer:
                raise ValueError("Jawaban kosong")
            self.send_json(200, {"answer": answer})
        except (HTTPError, URLError, TimeoutError, ValueError, OSError):
            self.send_json(502, {"error": "AI online belum dapat dihubungi."})


def main():
    global KEY
    KEY = os.environ.get("OPENAI_API_KEY", "").strip()
    print("DompetKost — peluncur lokal")
    if not KEY:
        print("Masukkan API key OpenAI untuk pilihan AI online.")
        print("Tekan Enter untuk memakai asisten lokal saja.")
        try:
            KEY = getpass.getpass("API key: ").strip()
        except (EOFError, KeyboardInterrupt):
            KEY = ""
    try:
        server = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    except OSError:
        print("Port 8765 sedang dipakai. Tutup peluncur DompetKost lain lalu coba lagi.")
        return
    url = f"http://127.0.0.1:{PORT}/"
    print("Buka:", url)
    print("Biarkan jendela ini terbuka selama menggunakan aplikasi. Tekan Ctrl+C untuk berhenti.")
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
