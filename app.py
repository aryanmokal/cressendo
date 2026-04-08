from flask import Flask, jsonify, render_template
import serial
import serial.tools.list_ports
import threading
import time

app = Flask(__name__)

rssi_data = []
filtered_data = []
ser = None

# 🔌 Auto-connect
def connect_serial():
    ports = serial.tools.list_ports.comports()
    for port in ports:
        try:
            s = serial.Serial(port.device, 115200, timeout=1)
            time.sleep(2)
            print(f"✅ Connected to {port.device}")
            return s
        except:
            continue
    print("❌ No serial port found.")
    return None

ser = connect_serial()

# 🔥 Smooth filter (VERY IMPORTANT)
def smooth(new_val):
    if len(filtered_data) == 0:
        return new_val
    return 0.7 * filtered_data[-1] + 0.3 * new_val  # weighted smoothing

# 🔥 Read ESP32
def read_serial():
    global rssi_data, filtered_data, ser

    while True:
        try:
            if ser is None or not ser.is_open:
                time.sleep(2)
                ser = connect_serial()
                continue

            line = ser.readline().decode(errors='ignore').strip()

            if line.startswith("RSSI:"):
                val = int(line.split(":")[1])

                rssi_data.append(val)

                smooth_val = smooth(val)
                filtered_data.append(smooth_val)

                if len(filtered_data) > 200:
                    filtered_data[:] = filtered_data[-200:]

        except:
            ser = None
            time.sleep(2)

threading.Thread(target=read_serial, daemon=True).start()

# 🧠 Movement detection (LESS NOISE SENSITIVE)
def detect_status():
    if len(filtered_data) < 20:
        return "Collecting"

    window = filtered_data[-20:]

    # difference-based movement
    diffs = [abs(window[i] - window[i-1]) for i in range(1, len(window))]
    avg_diff = sum(diffs) / len(diffs)

    if avg_diff > 0.8:   # tuned threshold
        return "Normal"
    else:
        return "Critical"

# 🌐 API
@app.route('/data')
def data():
    return jsonify({
        "values": filtered_data,
        "status": detect_status()
    })

@app.route('/')
def home():
    return render_template("index.html")

if __name__ == '__main__':
    app.run(debug=False)