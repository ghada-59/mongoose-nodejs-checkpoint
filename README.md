# Mongoose & MongoDB with Node.js — Checkpoint

A complete implementation of the Mongoose checkpoint. It defines a `Person` model and implements all ten requested database operations.

## 1. Requirements

- Node.js **20.19.0 or later** (required by Mongoose 9)
- npm
- A MongoDB database: MongoDB Atlas or a local MongoDB server

Check your versions:

```bash
node -v
npm -v
```

## 2. Install the dependencies

Open a terminal in the project folder and run:

```bash
npm install
```

The project uses:

- `mongoose` to model documents and communicate with MongoDB
- `dotenv` to load the private MongoDB URI from `.env`

## 3. Configure the database connection

1. Copy `.env.example` and rename the copy to `.env`.
2. Open `.env` and replace the placeholder with your MongoDB connection URI.
3. Keep the URI between quotes and do not add spaces around `=`.

Example for MongoDB Atlas:

```env
MONGO_URI="mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/mongoose_checkpoint?retryWrites=true&w=majority"
```

Example for a local MongoDB server:

```env
MONGO_URI="mongodb://127.0.0.1:27017/mongoose_checkpoint"
```

For Atlas, create a database user and allow your computer's IP address in Network Access. Use a dedicated database named `mongoose_checkpoint` for this exercise. If your password contains special characters, URL-encode them in the connection URI.

**Important:** `.env` is listed in `.gitignore`. Never commit your real database URI, username, or password to GitHub.

## 4. Connect to MongoDB

Run:

```bash
npm start
```

A successful connection displays:

```text
MongoDB connection established successfully.
The Mongoose checkpoint is ready. Run "npm run demo" to test CRUD operations.
```

## 5. Run the complete CRUD demonstration

Run:

```bash
npm run demo
```

The demo creates sample records and executes every operation in sequence. It includes deletion operations, so run it against the dedicated `mongoose_checkpoint` database rather than a database containing personal or important data.

## 6. Check JavaScript syntax

Run:

```bash
npm run check
```

## 7. Checkpoint requirements covered

| Checkpoint requirement | Implementation |
|---|---|
| MongoDB URI stored in `.env` as `MONGO_URI` | `.env.example` + `config/database.js` |
| Person schema | `models/Person.js` |
| Create and save one person | `createAndSavePerson()` |
| Create multiple people | `createManyPeople(arrayOfPeople, done)` |
| Find people by name | `findPeopleByName(personName, done)` |
| Find one person by favorite food | `findOneByFood(food, done)` |
| Find person by `_id` | `findPersonById(personId, done)` |
| Add `hamburger` and save | `addFavoriteFood(personId, done)` |
| Update a person's age to 20 | `updatePersonAge(personName, done)` |
| Delete one person by `_id` | `deletePerson(personId, done)` |
| Delete all people named Mary | `deleteMary(done)` |
| Sort, limit and hide age for burrito lovers | `queryChain(done)` |

All operation functions preserve the Node callback signature `done(error, data)`. Current Mongoose methods return Promises, so `operations/personOperations.js` bridges each Promise to the required callback.

## 8. Important compatibility notes

The checkpoint instructions contain legacy Mongoose syntax. This project uses the current Mongoose API:

| Legacy syntax in the instructions | Current implementation |
|---|---|
| `mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })` | `mongoose.connect(uri)` |
| `document.save(callback)` | `document.save().then(...).catch(...)` |
| `findByIdAndRemove()` | `findByIdAndDelete()` |
| `Model.remove({ name: 'Mary' })` | `Model.deleteMany({ name: 'Mary' })` |
| `{ new: true }` | `{ returnDocument: 'after' }` |

These changes are necessary because modern Mongoose no longer accepts callbacks for model operations, removed `remove()` in Mongoose 7, removed `findByIdAndRemove()` in Mongoose 8, and recommends `returnDocument: 'after'` in Mongoose 9.

## 9. Suggested GitHub commands

Before pushing, confirm that `.env` is not tracked:

```bash
git status
```

Then:

```bash
git add .
git commit -m "Complete Mongoose and MongoDB checkpoint"
git push
```

Do not use `git add .env` and do not publish your database credentials.
