npm init typescript

npm i -D nodemon
"dev": "nodemon --exec node ./src/index.ts"

npm i express
npm i -D @types/express

npm i body parser
npm i -D @types/body-parser
nemtom ez a ketto kell-e

npm i -D dotenv

npm i cors
npm i -D @types/cors
npm i mysql2

docker run --name [a szerver neve] -e   MYSQL_ROOT_PASSWORD=[a szerver jelszava] -p 3306:3306 -d mysql:latest