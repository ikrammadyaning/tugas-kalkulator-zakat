import os
import sys
import time
from colorama import Fore, Style, init
init(autoreset=True)

# angka di belakang lirik nya itu jeda waktu perbaris nya

lyrics = [
    ("Forget about wheeeereeee we areeee and let goooo", 1),
    ("We're soo close", 0.5),
    ("If you don't know", 0.3),
    ("where to start", 0.3),
    ("Just hold on and don't runno", 0.5),
    ("We're looking back", 0.3),
    ("we messed around",0.3),
    ("But that was then and this is now", 0.4),
    ("All we need is enough love to hold us", 1),
    ("Where we are", 0.2),
    ("Summer days rushin' by, you and me", 1),
    ("Makes it harder to see underneath", 1.2),
    ("Did we ever know? Did we ever know?", 1.0),
    ("Did we ever know? (Did we ever know?)", 0.3),
]

colors = [Fore.YELLOW, Fore.BLUE, Fore.YELLOW, Fore.BLUE, Fore.YELLOW, Fore.BLUE]

def type_text(text, delay=0.05, color=Fore.WHITE):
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
