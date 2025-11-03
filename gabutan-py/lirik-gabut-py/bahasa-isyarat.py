import cv2
import mediapipe as mp

# Inisialisasi MediaPipe
mp_hands = mp.solutions.hands
mp_drawing = mp.solutions.drawing_utils

# Jalankan kamera
cap = cv2.VideoCapture(0)

with mp_hands.Hands(
    max_num_hands=1,            # deteksi 1 tangan
    min_detection_confidence=0.7,
    min_tracking_confidence=0.7
) as hands:

    while cap.isOpened():
        success, frame = cap.read()
        if not success:
            break

        # Flip horizontal (biar kayak cermin)
        frame = cv2.flip(frame, 1)

        # Ubah warna ke RGB (karena MediaPipe pakai RGB)
        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)

        # Proses deteksi tangan
        result = hands.process(rgb)

        # Kalau tangan terdeteksi
        if result.multi_hand_landmarks:
            for hand_landmarks in result.multi_hand_landmarks:
                mp_drawing.draw_landmarks(
                    frame, hand_landmarks, mp_hands.HAND_CONNECTIONS)

        # Tampilkan hasil
        cv2.imshow('Bahasa Isyarat (Tekan Q untuk keluar)', frame)

        # Tekan Q untuk keluar
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

cap.release()
cv2.destroyAllWindows()
