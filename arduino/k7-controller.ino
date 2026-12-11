const long BAUD_RATE = 115200;
const char* CONTROLLER_NAME = "k7-controller";
const unsigned long TICK_INTERVAL = 1000;

String incomingLine;
unsigned long lastTick = 0;

// TCS3200
const int S0_PIN = 3; // violet
const int S1_PIN = 4; // marron
const int S2_PIN = 6; // gris
const int S3_PIN = 7; // blanc
const int OUT_PIN = 5; // noir puis vert

// puis VCC orange sur 5v, GND bleu, E0 Noir puis gris sur GND aussi

// LED RVB
// const int LED_R = 9;
// const int LED_V = 10;
// const int LED_B = 11;

const int BUTTON_PIN = 2;
// Calibration : durées (µs) mesurées sur du blanc et du noir, dans les mêmes conditions
// Ordre : R, V, B. Valeurs d'exemple, à remplacer par tes mesures
const float BLANC[3] = { 60, 70, 60 };
const float BLANC_SF = 40;  // durée du canal sans filtre sur le blanc (à mesurer)

// Intensité 0-255 : le canal est normalisé par le canal sans filtre, puis comparé au blanc
int dureeVersRGB(unsigned long d, float blanc, unsigned long sf) {
  if (d == 0 || sf == 0) return 0;  // pas de signal
  float ratio = ((float)sf / d) / (BLANC_SF / blanc) * 1.2;
  return constrain((int)(255.0 * ratio), 0, 255);
}

void sendReady() {
  Serial.print("type:ready__controller:");
  Serial.println(CONTROLLER_NAME);
}

void readSerial() {
  while (Serial.available()) {
    char c = Serial.read();
    if (c == '\n') {
      incomingLine.trim();
      if (incomingLine == "type:ping") sendReady();
      incomingLine = "";
    } else {
      incomingLine += c;
    }
  }
}

/**
 * Lifecycle
 */
void setupSerial() {
  Serial.begin(BAUD_RATE);
  // Wait for the host to open the port.
  while (!Serial && millis() < 2000) {}
}


void setup() {
  setupSerial();
  sendReady();
  pinMode(S0_PIN, OUTPUT);
  pinMode(S1_PIN, OUTPUT);
  pinMode(S2_PIN, OUTPUT);
  pinMode(S3_PIN, OUTPUT);
  pinMode(OUT_PIN, INPUT_PULLUP);

  pinMode(BUTTON_PIN, INPUT_PULLUP);
  digitalWrite(S0_PIN, LOW);
  digitalWrite(S1_PIN, HIGH);

  delay(100);
}

// Médiane de 5 mesures : élimine les valeurs aberrantes
int mesureLissee() {
  unsigned long v[5];
  for (int i = 0; i < 5; i++) {
    v[i] = pulseIn(OUT_PIN, 0);
  }
  for (int i = 0; i < 4; i++) {
    for (int j = i + 1; j < 5; j++) {
      if (v[j] < v[i]) {
        unsigned long t = v[i];
        v[i] = v[j];
        v[j] = t;
      }
    }
  }
  return v[2];
}

void loop() {
  readSerial();
  digitalWrite(S2_PIN, 0);
  digitalWrite(S3_PIN, 0);
  delay(20);
  unsigned long rouge = pulseIn(OUT_PIN, LOW, 100000);

  digitalWrite(S2_PIN, 1);
  digitalWrite(S3_PIN, 1);
  delay(20);
  unsigned long vert = pulseIn(OUT_PIN, LOW, 100000);

  digitalWrite(S2_PIN, 0);
  digitalWrite(S3_PIN, 1);
  delay(20);
  unsigned long bleu = pulseIn(OUT_PIN, LOW, 100000);

  digitalWrite(S2_PIN, 1);
  digitalWrite(S3_PIN, 0);
  delay(20);
  unsigned long sansfiltre = pulseIn(OUT_PIN, LOW, 100000);

  if (digitalRead(BUTTON_PIN) == LOW) {
    int R = dureeVersRGB(rouge, BLANC[0], sansfiltre);
    int G = dureeVersRGB(vert, BLANC[1], sansfiltre);
    int B = dureeVersRGB(bleu, BLANC[2], sansfiltre);

    Serial.print("type:alternative__key:");
    Serial.print("colors");
    Serial.print("__r:");
    Serial.print(rouge);
    Serial.print("__v:");
    Serial.print(vert);
    Serial.print("__b:");
    Serial.print(bleu);
    Serial.print("__sf:");
    Serial.print(sansfiltre);
    Serial.print("__R:");
    Serial.print(R);
    Serial.print("__G:");
    Serial.print(G);
    Serial.print("__B:");
    Serial.println(B);

    delay(300);
  }
}
