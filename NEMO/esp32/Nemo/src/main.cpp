#include <Arduino.h>
#include <BH1750.h>
#include <Wire.h>
#include <Adafruit_BME280.h>
#include <MHZ19.h>
#include <bsec2.h>

BH1750 lightMeter;

void setup()
{
  Serial.begin(115200);
  Wire.begin();
  lightMeter.begin(BH1750::CONTINUOUS_HIGH_RES_MODE);
  Serial.println(F("BH1750 Test begin"));
  pinMode(0, OUTPUT);
}

void loop()
{
  float lux = lightMeter.readLightLevel();
//  Serial.print("Light: ");
  Serial.println(lux);
 // Serial.println(" lx");
 delay(100);
  if (lux > 20)
  {
    digitalWrite(0, HIGH);
  }
  else{
    digitalWrite(0, LOW);
  }
}
