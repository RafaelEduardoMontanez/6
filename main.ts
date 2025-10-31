let distanciaMin = 0
let distancia3 = 0
let distancia2 = 0
let distancia1 = 0
basic.showIcon(IconNames.Heart)
basic.forever(function () {
    // Sensor 1 (frontal)
    distancia1 = sonar.ping(
    DigitalPin.P1,
    DigitalPin.P2,
    PingUnit.Centimeters
    )
    // Sensor 2 (izquierdo)
    distancia2 = sonar.ping(
    DigitalPin.P13,
    DigitalPin.P14,
    PingUnit.Centimeters
    )
    // Sensor 3 (derecho)
    distancia3 = sonar.ping(
    DigitalPin.P15,
    DigitalPin.P16,
    PingUnit.Centimeters
    )
    // Calcular la distancia más cercana
    distanciaMin = Math.min(distancia1, Math.min(distancia2, distancia3))
    // Si está todo libre (>100 cm)
    // Si hay algo entre 100 y 50 cm
    // Si hay algo muy cerca (<50 cm)
    if (distanciaMin > 150) {
        // Apaga vibración
        pins.digitalWritePin(DigitalPin.P0, 0)
        music.stopAllSounds()
        basic.clearScreen()
    } else if (distanciaMin <= 100 && distanciaMin > 0) {
        // Vibra brevemente
        pins.digitalWritePin(DigitalPin.P0, 1)
        // Pitido corto
        music.playTone(330, music.beat(BeatFraction.Eighth))
        basic.showIcon(IconNames.SmallDiamond)
        basic.pause(200)
        // Detiene vibración
        pins.digitalWritePin(DigitalPin.P0, 0)
        basic.pause(200)
    } else if (distanciaMin <= 50 && distanciaMin > 0) {
        // Vibra constante
        pins.digitalWritePin(DigitalPin.P0, 1)
        // Sonido continuo
        music.playTone(440, music.beat(BeatFraction.Whole))
        basic.showIcon(IconNames.Skull)
    }
    basic.pause(100)
})
