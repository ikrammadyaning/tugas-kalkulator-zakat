import time
import os
import sys

# Lirik lagu (bisa kamu ubah sesuka hati)
lyrics = [
    "mau tak mau",
    "harus menolakmu",
    "karena ku sudah ada pengganti dirimu",
    "kamu yang sekarang bukan lah yang dulu"
    "maafkan mantan aku tak mauuuuu"
    "cinta ku pada muu bersemi kembali"
    "mau kah? kmau jadi pacar ku lagi?"
]

# Fungsi buat animasi teks berjalan (per huruf)
def type_text(text, delay=0.05):
    for char in text:
        sys.stdout.write(char)
        sys.stdout.flush()
        time.sleep(delay)
    print()  # ganti baris setelah selesai

# Main loop
def play_lyrics(lyrics, line_delay=1.5):
    os.system('cls' if os.name == 'nt' else 'clear')
    print("🎵  Lirik Lagu  🎵\n")
    for line in lyrics:
        type_text(line)
        time.sleep(line_delay)

if __name__ == "__main__":
    play_lyrics(lyrics)
