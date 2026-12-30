// EDIT THIS FILE to change items, prices and pictures. Keep it next to price-games.html.
// image can be a web address ("https://...jpg") or a local file ("images/pencils.jpg").
// Keep the quotes and commas. Prices are numbers with no $ sign.
const GAME_DATA = {
  clock: {
    seconds: 30,
    items: [                       // played in this order; whole-dollar prices work best
      { name: "Legos",   price: 99, image: "img/clock/capybara-bike-legos-99.png" },
      { name: "Card Game", price: 290, image: "img/clock/card-game-290.png" },
      { name: "Stacking Stones",  price: 1290, image: "img/clock/colored-stacking-stones-1290.png" },
      { name: "Gyroscope",  price: 359, image: "img/clock/gyroscope-359.png" },
      { name: "Jewelry Creator Set",  price: 599, image: "img/clock/jewelry-creator-set-599.png" },
      { name: "Magnetic Blocks",  price: 3300, image: "img/clock/magnetic-building-blocks-3300.png" },
      { name: "Pet Sounds",  price: 100, image: "img/clock/pet-sound-toy-100.png" },
      { name: "Playdough Maker",  price: 569, image: "img/clock/playdough-maker-569.png" },
      { name: "Eevee Toy",  price: 399, image: "img/clock/Pokemon-Eevee-399.png" },
      { name: "Lunala Toy",  price: 399, image: "img/clock/Pokemon-transforming-toy-399.png" },
      { name: "Stained Glass Gel",  price: 1199, image: "img/clock/stained-glass-gel-1199.png" },
      { name: "Toy Guitar",  price: 1285, image: "img/clock/toy-guitar-1285.png" },
      { name: "Toy Keyboard",  price: 1180, image: "img/clock/toy-keyboard-1180.png" },
      { name: "Water Gun",  price: 45, image: "img/clock/water-gun-45.png" },
      { name: "Wooden Puzzle",  price: 44, image: "img/clock/wooden-brain-teaser-puzzle-44.png" },
      { name: "Train Puzzle",  price: 300, image: "img/clock/wooden-train-puzzle-300.png" },
      
      { name: "Alarm Clock", price: 179, image: "img/clock/alarm-clock-179.png" },
      { name: "Dehumidifier", price: 8790, image: "img/clock/dehumidifier-8790.png" },
      { name: "Dish Dryer", price: 5170, image: "img/clock/dish-dryer-5150.png" },
      { name: "Electric Blanket", price: 1890, image: "img/clock/electric-blanket-1890.png" },
      { name: "Headphones", price: 348, image: "img/clock/headphones-348.png" },
      { name: "Heating Pad", price: 1688, image: "img/clock/heating-pad-1688.png" },
      { name: "Mario Party", price: 1590, image: "img/clock/Mario-Party-1590.png" },
      { name: "Massage Chair", price: 108000, image: "img/clock/massage-chair-108000.png" },
      { name: "Oven", price: 1690, image: "img/clock/oven-1690.png" },
      { name: "TV", price: 18900, image: "img/clock/TV-18900.png" },

      { name: "Bluetooth Microphone", price: 499, image: "img/clock/bluetooth-teaching-mic-499.png" },
      { name: "Cat Ear Headphones", price: 299, image: "img/clock/cat-ear-headphones-299.png" },
      { name: "MP4 Player", price: 988, image: "img/clock/MP4-player-988.png" },
      { name: "Karaoke Machine", price: 3390, image: "img/clock/karaoke-machine-3390.png" },
      { name: "Presenter with Laser Pointer", price: 1765, image: "img/clock/laser-pointer-1765.png" },
      { name: "Rainbow Roll Up Piano", price: 1180, image: "img/clock/rainbow-piano-1180.png" },
      { name: "Speaker Set", price: 35900, image: "img/clock/speaker-set-35900.png" }
    ]
  },
  climb: {
    limit: 500,                     // the climber falls after going OVER this many steps
    items: [

      { name: "Fan", price: 880, image: "img/cliff/fan-880.png" },
      { name: "Hairdryer", price: 990, image: "img/cliff/hairdryer-990.png" },
      { name: "Headphones", price: 899, image: "img/cliff/headphones-899.png" },
      { name: "Space Heater", price: 880, image: "img/cliff/space-heater-880.png" },
      { name: "Tea Kettle", price: 1088, image: "img/cliff/tea-kettle-1088.png" },
      { name: "Toaster", price: 988, image: "img/cliff/toaster-988.png" },
      { name: "Bluetooth Scale", price: 600, image: "img/cliff/scale-600.png" },
      { name: "Car Charger", price: 799, image: "img/cliff/car-charger-799.png" },
      { name: "Alarm", price: 799, image: "img/cliff/alarm-799.png" },
      { name: "LED Clock", price: 699, image: "img/cliff/LED-clock-699.png" },
      { name: "Monopoly Game", price: 999, image: "img/cliff/Monopoly-999.png" },
      { name: "Power Bank", price: 990, image: "img/cliff/power-bank-990.png" },
      { name: "Rice Cooker", price: 883, image: "img/cliff/rice-cooker-883.png" },
      { name: "Telephone", price: 688, image: "img/cliff/telephone-688.png" },
      { name: "Ultrasonic Rodent Repellent", price: 799, image: "img/cliff/ultrasonic-rodent-repeller-799.png" },
      { name: "Mosquito Lamp", price: 981, image: "img/cliff/mosquito-lamp-981.png" }

    ]
  },
  grocery: {
    min: 550,                       // win by landing between min and max
    max: 600,
    oneVisitPerItem: true,         // true: each item can be bought once (any quantity)
                                   // false: keep buying until all 5 have been bought at least once
    items: [
      { name: "Chewy Candy",    price: 73, image: "img/grocery/chewy-candy-73.png" },
      { name: "Chicken Nuggets",    price: 139, image: "img/grocery/chicken-nuggets-139.png" },
      { name: "Chicken Wings",    price: 88, image: "img/grocery/chicken-wings-and-drumsticks-88.png" },
      { name: "Chocolate Bread",    price: 99, image: "img/grocery/chocolate-bread-99.png" },
      { name: "Milk",    price: 81, image: "img/grocery/milk-81.png" },
      { name: "Pineapple",    price: 85, image: "img/grocery/pineapple-85.png" },
      { name: "Sunflower Seeds",    price: 79, image: "img/grocery/sunflower-seeds-79.png" },
      { name: "Tomatoes",    price: 59, image: "img/grocery/tomatoes-59.png" },

      { name: "Bananas",    price: 75, image: "img/grocery/bananas-75.png" },
      { name: "Chili Peppers",    price: 55, image: "img/grocery/chili-peppers-55.png" },
      { name: "Ginger",    price: 55, image: "img/grocery/ginger-55.png" },
      { name: "Wood Ear",    price: 45, image: "img/grocery/wood-ear-45.png" },
      { name: "Sweet Potato Leaves",    price: 29, image: "img/grocery/sweet-potato-leaves-29.png" },
      { name: "Green Peppers",    price: 69, image: "img/grocery/green-peppers-69.png" },
      { name: "Apple Juice",    price: 48, image: "img/grocery/apple-juice-48.png" },
      { name: "Lays Chips",    price: 40, image: "img/grocery/Lays-chips-40.png" },
      { name: "Black Tea",    price: 63, image: "img/grocery/black-tea-63.png" },
      { name: "Crunchoco",    price: 108, image: "img/grocery/Crunchoco-108.png" },
      { name: "Cabbage",    price: 78, image: "img/grocery/cabbage-78.png" },
      { name: "Chocolate Milk",    price: 81, image: "img/grocery/chocolate-milk-81.png" },
      { name: "Codfish Floss",    price: 73, image: "img/grocery/codfish-floss-73.png" },
      { name: "Cranberry Juice",    price: 46, image: "img/grocery/cranberry-juice-46.png" },
      { name: "Dried Mango",    price: 35, image: "img/grocery/dried-mango-35.png" },
      { name: "Kinmen Beef Jerky",    price: 199, image: "img/grocery/Kinmen-beef-jerky-199.png" },
      { name: "BBQ Brushes",    price: 20, image: "img/grocery/BBQ-brushes-20.png" },
      { name: "Peanut Tang Yuan",    price: 49, image: "img/grocery/peanut-tang-yuan-49.png" },
      { name: "Pork Jerky",    price: 127, image: "img/grocery/pork-jerky-127.png" },
      { name: "Prince Noodles",    price: 40, image: "img/grocery/prince-noodles-40.png" },
      { name: "Roasted Seaweed",    price: 85, image: "img/grocery/roasted-seaweed-85.png" },
      { name: "Sea Bream Fillets",    price: 239, image: "img/grocery/sea-bream-fillets-239.png" },
      { name: "Soyjoy",    price: 30, image: "img/grocery/Soyjoy-30.png" },
      { name: "Tofu",    price: 18, image: "img/grocery/tofu-18.png" }
    ]
  }
};
