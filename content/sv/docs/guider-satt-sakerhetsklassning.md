---
title: "Sätt säkerhetsklassning"
section: "guider"
slug: "guider/satt-sakerhetsklassning"
weight: 1
---

### Steg 1: Skapa en säkerhetsklassning
1. Klicka på **Admin** (uppe till höger).
2. Öppna **Security Settings**.
3. Skapa klassningsnivåer (t.ex. *Hög säkerhetsklassning*, *Standardklassning*).

### Steg 2: Koppla AI-modeller
1. Gå till **Models** (vänstermenyn).
2. Ange vilka modeller som hör till varje klassning.
   - Exempel: *Hög säkerhet* → endast svenska/EU-modeller som **Llama 3.3 SWE**.
3. Spara inställningarna.

### Steg 3: Tilldela ett Space
1. I varje Space väljer **Space Admin** rätt klassning.
2. Användare i det Spacet kan bara välja modeller som är tillåtna för klassningen.
