namespace SpriteKind {
    export const Dora1 = SpriteKind.create()
    export const fox2 = SpriteKind.create()
}
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile1`, function (sprite, location) {
    game.gameOver(false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile2`, function (sprite, location) {
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    game.showLongText("Mikkel ræv:\"Hvad laver du her i min skov, lille Dora’", DialogLayout.Bottom)
    pause(100)
    game.showLongText("Dora: ’Hola, Mikkel! Kan du hjælpe mig med at finde vejen til Slottet?’ ", DialogLayout.Bottom)
    pause(100)
    game.showLongText("Mikkel røv:’ Måske... men du skal svare rigtigt på mine 3 spørgsmål!", DialogLayout.Bottom)
    pause(100)
    game.showLongText(" Er det spanske flag rød og gul", DialogLayout.Bottom)
    svar1 = game.askForString("Er det spanske flag rød og gul?")
    if (svar1 == "ja") {
        music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.UntilDone)
        game.showLongText("RIGTIGT!", DialogLayout.Bottom)
    } else {
        music.play(music.melodyPlayable(music.bigCrash), music.PlaybackMode.UntilDone)
        game.showLongText("forkert!", DialogLayout.Bottom)
        game.gameOver(false)
    }
    game.showLongText("Er hovedstaden i Spanien København", DialogLayout.Bottom)
    svar2 = game.askForString("Er hovedstaden i Spanien København")
    if (svar2 == "nej") {
        music.play(music.melodyPlayable(music.baDing), music.PlaybackMode.UntilDone)
        game.showLongText("RIGTIGT!", DialogLayout.Bottom)
    } else {
        music.play(music.melodyPlayable(music.bigCrash), music.PlaybackMode.UntilDone)
        game.showLongText("forkert!", DialogLayout.Bottom)
        game.gameOver(false)
    }
    game.showLongText("Er Spanien en del af Europa", DialogLayout.Bottom)
    svar3 = game.askForString("Er Spanien en del af Europa")
    if (svar3 == "ja") {
        music.play(music.melodyPlayable(music.wawawawaa), music.PlaybackMode.UntilDone)
        game.showLongText("RIGTIGT!", DialogLayout.Bottom)
    } else {
        music.play(music.melodyPlayable(music.bigCrash), music.PlaybackMode.UntilDone)
        game.showLongText("forkert!", DialogLayout.Bottom)
        game.gameOver(false)
    }
    sprites.destroy(mySprite)
})
let svar3 = ""
let svar2 = ""
let svar1 = ""
let mySprite: Sprite = null
scene.setBackgroundColor(7)
mySprite = sprites.create(img`
    . . . . . f f f f f f . . . . . 
    . . . . f f f f f f f f . . . . 
    . . . f f f f f f f f f f . . . 
    . . f f f f f f f f f f f f . . 
    . . f f f f f f f f f f f f . . 
    . f f f f f f e e f f f f f f . 
    . f f f f f e e e e f f f f f . 
    . f f f f b f e e f b f f f f . 
    . f f f e 1 f 4 4 f 1 e f f f . 
    f f f f f 4 4 4 4 4 4 f f f f f 
    f f f f f f e e e e f f f f f f 
    . f f f f b a a a a b f e e f . 
    . . f 4 c a a a a a a c 4 e . . 
    . . f f b d 3 3 3 3 b b f e . . 
    . . . f f 1 3 3 3 3 d f f . . . 
    . . . . . f f 9 9 f f . . . . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite, 100, 40)
tiles.setCurrentTilemap(tilemap`level1`)
mySprite.ay = 350
scene.cameraFollowSprite(mySprite)
pause(100)
let Star = sprites.create(img`
    . . . . . . . b b . . . . . . . 
    . . . . . . b d d b . . . . . . 
    . . . . . b d 5 5 d b . . . . . 
    . . . . b b 5 5 5 5 b b . . . . 
    . . . . b 5 5 5 5 5 5 b . . . . 
    b b b b b 5 5 5 5 1 1 d b b b b 
    b 5 5 5 5 5 5 5 5 1 1 1 5 5 5 b 
    b d d 5 5 5 5 5 5 1 1 1 5 d d b 
    . b d d 5 5 5 5 5 5 5 5 d d b . 
    . . b b 5 5 5 5 5 5 5 5 b b . . 
    . . c b 5 5 5 5 5 5 5 5 b c . . 
    . . c 5 5 5 5 d d 5 5 5 5 c . . 
    . . c 5 5 d b b b b d 5 5 c . . 
    . . c 5 d b c c c c b d 5 c . . 
    . . c c c c . . . . c c c c . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
Star.setPosition(138, 52)
mySprite.setPosition(82, 60)
game.showLongText("Dora du skal ud på en spændene ekspedition, men pas på! Mikkel ræv er på spil, og han kan være farlig, hvis du ikke svare rigtig på hans spørgsmål", DialogLayout.Bottom)
pause(200)
game.splash("Held og lykke Dora!")
pause(200)
Star.sayText(":)")
sprites.destroy(Star)
pause(100)
mySprite = sprites.create(img`
    bbbb........bbbb.................
    c44bb......bb44b.................
    c444bb....bb444c.................
    c4b44bccccb44b4c.................
    c4bb44bccb44bb4c.................
    c43b44444444b34c.................
    c43344444444334c.................
    c44344444444344c.................
    c44444441144444c.................
    c444ff41114ff44c........bbbbbb...
    c444ff41111ff44c.......c444444bb.
    c44441111111444c......c44444444b.
    c4441111fff1144c.....c4441114444b
    c444c11fff1144bc.....c4411111444b
    c444cc111111c4bc.....c411dd11144b
    c44444bb33cc44bcc....cbddbbd1144c
    c444444b33c44444bbccccbbdbbb1144c
    c4444444bb4444444444444444bb1444c
    c444411114444444444444444444b444c
    c444111111444444444444444444444c.
    c44411111114444444444444444444cc.
    c44111111114444444444444444444c..
    c44111111111444444444444444444c..
    cb4111111111444444444444444444c..
    .f4111111111444444444444444444c..
    .ff111111111444444444444444444c..
    ..fb11111111444444444444444444c..
    ...fb1111114444444111111444444c..
    ...fbbb11114444441111111144444c..
    ....fbbfffb4444ccccccccccb4444c..
    ....fbbf..f444c.....fbbf.c4444c..
    ....fbbf..f444c.....fbbf.cc4444c.
    ....fbbf..f44c.......fbf..cc444c.
    ....fbbf..f44c.......fbbf..cc44c.
    ....fbbf..f44c.......fbbf...c44c.
    ....fbbf..f44c......fbbbf...c44c.
    ...fbbbf..f44c......ffff....cb4c.
    ...fbbf..f444c.............c444c.
    ...ffff..f44cc.............c444c.
    .........fffc..............cccc..
    `, SpriteKind.Enemy)
controller.moveSprite(mySprite, 100, 40)
