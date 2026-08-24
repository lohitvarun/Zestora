from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import mimetypes
import uuid
import os

ROOT = Path(__file__).parent
HOST = "0.0.0.0"
PORT = int(os.environ.get("PORT", 8000))


class ZestoraHandler(BaseHTTPRequestHandler):

    def send_json(self, data, status=200):
        response = json.dumps(data).encode("utf-8")

        self.send_response(status)
        self.send_header(
            "Content-Type",
            "application/json; charset=utf-8"
        )
        self.send_header(
            "Content-Length",
            str(len(response))
        )
        self.end_headers()

        self.wfile.write(response)

    def read_json(self):
        length = int(self.headers.get("Content-Length", 0))
        data = self.rfile.read(length)

        if not data:
            return {}

        return json.loads(data.decode("utf-8"))

    # -------------------------
    # GET REQUESTS
    # -------------------------

    def do_GET(self):

        # Test backend
        if self.path == "/api/health":
            self.send_json({
                "success": True,
                "message": "Zestora backend is running!"
            })
            return

        # Homepage
        if self.path == "/":
            file_path = ROOT / "index.html"

        else:
            requested_path = self.path.split("?")[0]
            file_path = ROOT / requested_path.lstrip("/")

        # Security check
        try:
            file_path.resolve().relative_to(ROOT.resolve())
        except ValueError:
            self.send_error(403)
            return

        # Check if file exists
        if file_path.is_file():

            content_type = (
                mimetypes.guess_type(file_path.name)[0]
                or "application/octet-stream"
            )

            content = file_path.read_bytes()

            self.send_response(200)
            self.send_header(
                "Content-Type",
                content_type
            )
            self.send_header(
                "Content-Length",
                str(len(content))
            )
            self.end_headers()

            self.wfile.write(content)

        else:
            self.send_error(404, "File not found")

    # -------------------------
    # POST REQUESTS
    # -------------------------

    def do_POST(self):

        try:
            data = self.read_json()

        except Exception:
            self.send_json({
                "success": False,
                "message": "Invalid JSON data."
            }, 400)

            return

        # -------------------------
        # ORDER API
        # -------------------------

        if self.path == "/api/order":

            items = data.get("items", [])

            if not items:
                self.send_json({
                    "success": False,
                    "message": "Your cart is empty."
                }, 400)

                return

            order_id = (
                "ZES-" +
                uuid.uuid4().hex[:6].upper()
            )

            total = 0

            for item in items:

                price = float(
                    item.get("price", 0)
                )

                quantity = int(
                    item.get("qty", 1)
                )

                total += price * quantity

            print()
            print("========== NEW ORDER ==========")
            print("Order ID:", order_id)
            print("Items:", len(items))
            print("Total: ₹", round(total, 2))
            print("===============================")
            print()

            self.send_json({
                "success": True,
                "order_id": order_id,
                "message": "Order placed successfully!"
            })

            return

        # -------------------------
        # CONTACT API
        # -------------------------

        if self.path == "/api/contact":

            name = str(
                data.get("name", "")
            ).strip()

            email = str(
                data.get("email", "")
            ).strip()

            message = str(
                data.get("message", "")
            ).strip()

            if not name or not email or not message:

                self.send_json({
                    "success": False,
                    "message": "Please fill all fields."
                }, 400)

                return

            print()
            print("========= CONTACT MESSAGE =========")
            print("Name:", name)
            print("Email:", email)
            print("Message:", message)
            print("===================================")
            print()

            self.send_json({
                "success": True,
                "message": "Thanks! Your message has been received."
            })

            return

        # Unknown API

        self.send_json({
            "success": False,
            "message": "API endpoint not found."
        }, 404)


# -------------------------
# START SERVER
# -------------------------

if __name__ == "__main__":

    print("=" * 50)
    print("             ZESTORA FOOD WEBSITE")
    print("=" * 50)

    print(
        "Backend running at:"
        " http://127.0.0.1:8000"
    )

    print("Press Ctrl+C to stop the server.")

    print("=" * 50)

    server = ThreadingHTTPServer(
        (HOST, PORT),
        ZestoraHandler
    )

    server.serve_forever()