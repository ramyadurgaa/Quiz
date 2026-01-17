const questions = [
  {
    category: "programming",
    questions: [
      {
        question: "What does HTML stand for?",
        options: ["Hyper Text Pre Processor","Hyper Text Markup Language","Hyper Text Multiple Language","Hyper Tool Multi Language"],
        correctAnswer: 1
      },
      {
        question: "Which tag is used to create a hyperlink in HTML?",
        options: ["<a>", "<link>", "<href>", "<url>"],
        correctAnswer: 0
      },
      {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        correctAnswer: 2
      },
      {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["<!-- -->", "//", "/* */", "#"],
        correctAnswer: 1
      },
      {
        question: "Which keyword is used to declare a constant in JavaScript?",
        options: ["var", "let", "const", "static"],
        correctAnswer: 2
      },
      {
        question: "Which company developed Java?",
        options: ["Microsoft", "Sun Microsystems", "Google", "Apple"],
        correctAnswer: 1
      },
      {
        question: "Which data type is NOT primitive in JavaScript?",
        options: ["Number", "String", "Boolean", "Object"],
        correctAnswer: 3
      },
      {
        question: "Which operator is used to compare both value and type?",
        options: ["==", "!=", "===", "="],
        correctAnswer: 2
      },
      {
        question: "Which HTML tag is used to display images?",
        options: ["<image>", "<img>", "<src>", "<pic>"],
        correctAnswer: 1
      },
      {
        question: "Which method converts JSON to JavaScript object?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"],
        correctAnswer: 0
      },
      {
        question: "Which loop executes at least once?",
        options: ["for", "while", "do-while", "foreach"],
        correctAnswer: 2
      },
      {
        question: "Which language is mainly used for backend development?",
        options: ["HTML", "CSS", "Python", "Bootstrap"],
        correctAnswer: 2
      },
      {
        question: "Which HTML element is used for the largest heading?",
        options: ["<h6>", "<h4>", "<h2>", "<h1>"],
        correctAnswer: 3
      },
      {
        question: "What does CSS stand for?",
        options: [
          "Creative Style Sheets",
          "Cascading Style Sheets",
          "Computer Style Sheets",
          "Colorful Style Sheets"
        ],
        correctAnswer: 1
      },
      {
        question: "Which function is used to print output in JavaScript?",
        options: ["print()", "console.log()", "echo()", "write()"],
        correctAnswer: 1
      },
      {
        question: "Which keyword is used to define a class in Java?",
        options: ["function", "define", "class", "struct"],
        correctAnswer: 2
      },
      {
        question: "Which protocol is used to transfer web pages?",
        options: ["FTP", "SMTP", "HTTP", "SNMP"],
        correctAnswer: 2
      },
      {
        question: "Which symbol is used for logical AND?",
        options: ["&&", "&", "||", "|"],
        correctAnswer: 0
      },
      {
        question: "Which language is used for database queries?",
        options: ["C", "Java", "SQL", "Python"],
        correctAnswer: 2
      },
      {
        question: "Which HTML attribute specifies an image source?",
        options: ["href", "alt", "src", "link"],
        correctAnswer: 2
      }
    ]
  },

  {
    category: "geography",
    questions: [
      {
        question: "What is the capital of India?",
        options: ["Mumbai", "Chennai", "New Delhi", "Kolkata"],
        correctAnswer: 2
      },
      {
        question: "Which is the largest continent?",
        options: ["Africa", "Asia", "Europe", "Australia"],
        correctAnswer: 1
      },
      {
        question: "Which is the longest river in the world?",
        options: ["Amazon", "Nile", "Ganga", "Yangtze"],
        correctAnswer: 1
      },
      {
        question: "Which ocean is the largest?",
        options: ["Indian", "Atlantic", "Arctic", "Pacific"],
        correctAnswer: 3
      },
      {
        question: "Which country has the largest population?",
        options: ["USA", "China", "India", "Russia"],
        correctAnswer: 2
      },
      {
        question: "Which desert is the largest in the world?",
        options: ["Sahara", "Gobi", "Thar", "Kalahari"],
        correctAnswer: 0
      },
      {
        question: "Which mountain range contains Mount Everest?",
        options: ["Andes", "Rockies", "Himalayas", "Alps"],
        correctAnswer: 2
      },
      {
        question: "Which country is known as the Land of Rising Sun?",
        options: ["China", "Japan", "Thailand", "Korea"],
        correctAnswer: 1
      },
      {
        question: "Which continent has the most countries?",
        options: ["Asia", "Africa", "Europe", "South America"],
        correctAnswer: 1
      },
      {
        question: "Which is the smallest continent?",
        options: ["Europe", "Australia", "Antarctica", "South America"],
        correctAnswer: 1
      },
      {
        question: "Which river flows through Egypt?",
        options: ["Amazon", "Nile", "Danube", "Tigris"],
        correctAnswer: 1
      },
      {
        question: "Which country has the longest coastline?",
        options: ["USA", "Australia", "Russia", "Canada"],
        correctAnswer: 3
      },
      {
        question: "Which is the coldest continent?",
        options: ["Europe", "Asia", "Antarctica", "Africa"],
        correctAnswer: 2
      },
      {
        question: "Which is the highest plateau in the world?",
        options: ["Deccan", "Tibetan", "Iranian", "Mexican"],
        correctAnswer: 1
      },
      {
        question: "Which country is famous for pyramids?",
        options: ["Mexico", "Peru", "Egypt", "Iraq"],
        correctAnswer: 2
      },
      {
        question: "Which sea separates Europe and Africa?",
        options: ["Red Sea", "Mediterranean Sea", "Black Sea", "Arabian Sea"],
        correctAnswer: 1
      },
      {
        question: "Which continent is also a country?",
        options: ["Europe", "Antarctica", "Australia", "Africa"],
        correctAnswer: 2
      },
      {
        question: "Which country is known as the Land of Thousand Lakes?",
        options: ["Norway", "Sweden", "Finland", "Iceland"],
        correctAnswer: 2
      },
      {
        question: "Which river is the longest in India?",
        options: ["Yamuna", "Godavari", "Ganga", "Krishna"],
        correctAnswer: 2
      },
      {
        question: "Which country has the most time zones?",
        options: ["USA", "Russia", "France", "China"],
        correctAnswer: 2
      }
    ]
  },

  {
    category: "mathematics",
    questions: [
      {
        question: "What is 10 × 10?",
        options: ["10", "100", "1000", "20"],
        correctAnswer: 1
      },
      {
        question: "What is the square root of 64?",
        options: ["6", "7", "8", "9"],
        correctAnswer: 2
      },
      {
        question: "What is 15 + 25?",
        options: ["30", "35", "40", "45"],
        correctAnswer: 2
      },
      {
        question: "What is the value of π?",
        options: ["2.14", "3.14", "4.13", "3.41"],
        correctAnswer: 1
      },
      {
        question: "What is 100 ÷ 4?",
        options: ["20", "25", "30", "40"],
        correctAnswer: 1
      },
      {
        question: "Which number is prime?",
        options: ["9", "15", "17", "21"],
        correctAnswer: 2
      },
      {
        question: "What is 7 × 8?",
        options: ["54", "56", "64", "58"],
        correctAnswer: 1
      },
      {
        question: "What is the cube of 3?",
        options: ["6", "9", "18", "27"],
        correctAnswer: 3
      },
      {
        question: "What is 50% of 200?",
        options: ["50", "100", "150", "200"],
        correctAnswer: 1
      },
      {
        question: "What is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        correctAnswer: 2
      },
      {
        question: "What is 9²?",
        options: ["18", "27", "81", "72"],
        correctAnswer: 2
      },
      {
        question: "What is 144 ÷ 12?",
        options: ["10", "11", "12", "14"],
        correctAnswer: 2
      },
      {
        question: "What is the perimeter of a square with side 5?",
        options: ["10", "15", "20", "25"],
        correctAnswer: 2
      },
      {
        question: "What is the value of 2³?",
        options: ["4", "6", "8", "16"],
        correctAnswer: 2
      },
      {
        question: "Which is an even number?",
        options: ["7", "11", "13", "14"],
        correctAnswer: 3
      },
      {
        question: "What is 1/2 + 1/2?",
        options: ["1", "2", "0", "1/4"],
        correctAnswer: 0
      },
      {
        question: "How many sides does a hexagon have?",
        options: ["5", "6", "7", "8"],
        correctAnswer: 1
      },
      {
        question: "What is 3 × 0?",
        options: ["0", "3", "1", "Undefined"],
        correctAnswer: 0
      },
      {
        question: "What is 11 × 11?",
        options: ["111", "110", "121", "101"],
        correctAnswer: 2
      },
      {
        question: "What is the sum of angles in a triangle?",
        options: ["90°", "180°", "270°", "360°"],
        correctAnswer: 1
      }
    ]
  },

  {
    category: "entertainment",
    questions: [
      {
        question: "Who is known as the King of Pop?",
        options: ["Elvis Presley", "Michael Jackson", "Justin Bieber", "Bruno Mars"],
        correctAnswer: 1
      },
      {
        question: "Which movie features Iron Man?",
        options: ["Avatar", "Avengers", "Titanic", "Inception"],
        correctAnswer: 1
      },
      {
        question: "Which platform streams web series?",
        options: ["Netflix", "Gmail", "Google Maps", "WhatsApp"],
        correctAnswer: 0
      },
      {
        question: "Who directed the movie Titanic?",
        options: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "Ridley Scott"],
        correctAnswer: 1
      },
      {
        question: "Which is a famous Disney character?",
        options: ["Batman", "Mickey Mouse", "Superman", "Hulk"],
        correctAnswer: 1
      },
      {
        question: "Which movie won Best Picture Oscar in 2020?",
        options: ["Joker", "1917", "Parasite", "Once Upon a Time"],
        correctAnswer: 2
      },
      {
        question: "Who played Jack in Titanic?",
        options: ["Brad Pitt", "Leonardo DiCaprio", "Tom Cruise", "Johnny Depp"],
        correctAnswer: 1
      },
      {
        question: "Which is a Marvel movie?",
        options: ["Frozen", "Iron Man", "Harry Potter", "Jumanji"],
        correctAnswer: 1
      },
      {
        question: "Which singer sang 'Shape of You'?",
        options: ["Ed Sheeran", "Shawn Mendes", "Adele", "Drake"],
        correctAnswer: 0
      },
      {
        question: "Which movie features a blue alien world?",
        options: ["Avatar", "Interstellar", "Gravity", "Matrix"],
        correctAnswer: 0
      },
      {
        question: "Which cartoon character lives in a pineapple?",
        options: ["Mickey Mouse", "SpongeBob", "Tom", "Dora"],
        correctAnswer: 1
      },
      {
        question: "Which movie series features Hogwarts?",
        options: ["Narnia", "Harry Potter", "Twilight", "Lord of the Rings"],
        correctAnswer: 1
      },
      {
        question: "Who is the lead actor in Mission Impossible?",
        options: ["Tom Hanks", "Tom Cruise", "Brad Pitt", "Will Smith"],
        correctAnswer: 1
      },
      {
        question: "Which app is used for short videos?",
        options: ["LinkedIn", "TikTok", "Gmail", "Drive"],
        correctAnswer: 1
      },
      {
        question: "Which movie is about dreams within dreams?",
        options: ["Interstellar", "Inception", "Tenet", "Prestige"],
        correctAnswer: 1
      },
      {
        question: "Which superhero uses a shield?",
        options: ["Thor", "Iron Man", "Captain America", "Hulk"],
        correctAnswer: 2
      },
      {
        question: "Which movie is animated?",
        options: ["Avengers", "Frozen", "Joker", "Gladiator"],
        correctAnswer: 1
      },
      {
        question: "Who sang 'Thriller'?",
        options: ["Prince", "Michael Jackson", "Elton John", "Eminem"],
        correctAnswer: 1
      },
      {
        question: "Which movie features dinosaurs?",
        options: ["Jurassic Park", "Avatar", "Titanic", "Matrix"],
        correctAnswer: 0
      },
      {
        question: "Which is a Bollywood movie?",
        options: ["Inception", "Dangal", "Avatar", "Titanic"],
        correctAnswer: 1
      }
    ]
  }
];