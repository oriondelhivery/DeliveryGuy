const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 400,
  backgroundColor: '#5c94fc',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 500 },
      debug: false
    }
  },
  scene: { preload, create, update }
};

let player, cursors, obstacles, house;

const game = new Phaser.Game(config);

function preload() {
  this.load.image('player', 'assets/player.png');
  this.load.image('vehicle', 'assets/vehicle.png');
  this.load.image('pothole', 'assets/pothole.png');
  this.load.image('house', 'assets/house.png');
}

function create() {
  player = this.physics.add.sprite(100, 300, 'player').setScale(2);
  player.setCollideWorldBounds(true);

  obstacles = this.physics.add.group();

  this.time.addEvent({
    delay: 2000,
    callback: () => {
      if (Phaser.Math.Between(0,1)) {
        let car = obstacles.create(800, 320, 'vehicle');
        car.setVelocityX(-200);
      } else {
        let hole = obstacles.create(800, 360, 'pothole');
        hole.setVelocityX(-200);
      }
    },
    loop: true
  });

  house = this.physics.add.staticImage(750, 300, 'house');

  this.physics.add.overlap(player, obstacles, gameOver, null, this);
  this.physics.add.overlap(player, house, deliverPackage, null, this);

  cursors = this.input.keyboard.createCursorKeys();
}

function update() {
  if (cursors.left.isDown) player.setVelocityX(-160);
  else if (cursors.right.isDown) player.setVelocityX(160);
  else player.setVelocityX(0);

  if (cursors.up.isDown && player.body.touching.down) {
    player.setVelocityY(-350);
  }
}

function gameOver() {
  this.scene.restart();
}

function deliverPackage() {
  alert("Package Delivered! 🎉");
  this.scene.restart();
}
