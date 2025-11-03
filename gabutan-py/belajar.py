import os
import sys
import time
from colorama import Fore, Style, init
init(autoreset=True)

# angka di belakang lirik nya itu jeda waktu perbaris nya

lyrics = [
    ("aku mau cari jalan tengah", 0.2),
    ("buat kamu,apa yang ga bisa?", 0.4),
    ("ajak kamu ke angkasa", 0.6),
    ("to the moon,kita berdansa?", 0.4),
    ("aku wish you beeeeeeeeeeeeeeeest", 0.3),
    ("kamu yang the beeeeeest", 0.4),
    ("kata mamaaku", 0.9),
    ("masih muda", 0.2),
    ("banyak waktu", 0.9),
    ("kumerasaaaaaaaaaaaakann apa yaaanngg kau rasakan", 1.2),
    ("tanpa ragu kubilang kamu yang paling Paham aku", 0.9),
]

colors = [Fore.YELLOW, Fore.MAGENTA, Fore.YELLOW, Fore.MAGENTA, Fore.YELLOW, Fore.MAGENTA]

def type_text(text, delay=0.05, color=Fore.WHITE):
    for char in text:
        sys.stdout.write(color + Style.BRIGHT + char)
        sys.stdout.flush()
        time.sleep(delay)
    print()

def play_lyrics(lyrics):
    os.system('cls' if os.name == 'nt' else 'clear')
    print(Fore.RED + Style.BRIGHT + "{  KASIH ABA-ABA V2  }\n")
    for i, (line, line_delay) in enumerate(lyrics):
        color = colors[i % len(colors)]
        type_text(line, delay=0.05, color=color)
        time.sleep(float(line_delay))  # jeda khusus baris ini

if __name__ == "__main__":
    play_lyrics(lyrics)
