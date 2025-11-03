import os
import sys
import time
from colorama import Fore, Style, init
init(autoreset=True)

# angka di belakang lirik nya itu jeda waktu perbaris nya

lyrics = [
    ("Meskipun engkau telah pergi", 0.5),
    ("Mungkin takkan kembali", 0.5),
    ("Aku di sini, tetap di sini, Sayangku", 0.7),
    ("Aku masih rindu padamu", 0.5),
    ("Aku masih sayang padamu", 0.3),
    ("Meski kini cintamu bukan aku", 0.4),
    ("Dan kini aku tahu", 1),
    ("Jendela hatimu tertutup untukku", 0.2),
    ("Ingin kulihat lagi", 1),
    ("Wajah yang selalu kurindu", 1.2),
]

colors = [Fore.YELLOW, Fore.CYAN, Fore.YELLOW, Fore.CYAN, Fore.YELLOW, Fore.CYAN]

def type_text(text, delay=0.8, color=Fore.WHITE):
    for char in text:
        sys.stdout.write(color + Style.BRIGHT + char)
        sys.stdout.flush()
        time.sleep(delay)
    print()

def play_lyrics(lyrics):
    os.system('cls' if os.name == 'nt' else 'clear')
    print(Fore.MAGENTA + Style.BRIGHT + "🎵  Lirik Lagu Berjalan  🎵\n")
    for i, (line, line_delay) in enumerate(lyrics):
        color = colors[i % len(colors)]
        type_text(line, delay=0.05, color=color)
        time.sleep(float(line_delay))  # jeda khusus baris ini

if __name__ == "__main__":
    play_lyrics(lyrics)
