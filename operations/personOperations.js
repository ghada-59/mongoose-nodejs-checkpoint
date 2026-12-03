const Person = require('../models/Person');

/**
 * Bridge a modern Mongoose Promise to the Node-style callback required by the
 * checkpoint: done(error, data). The Promise is also returned for flexibility.
 */
function completeWithCallback(operation, done) {
  if (typeof done !== 'function') {
    return operation;
  }

  operation.then(
    (data) => done(null, data),
    (error) => done(error)
  );

  return operation;
}

// 1. Create a Person document and save it to MongoDB.
function createAndSavePerson(done) {
  const person = new Person({
    name: 'John Doe',
    age: 30,
    favoriteFoods: ['pizza', 'pasta']
  });

  // Current Mongoose versions use the Promise returned by save().
  return completeWithCallback(person.save(), done);
}

// 2. Create several Person documents at once using Model.create().
function createManyPeople(arrayOfPeople, done) {
  return completeWithCallback(Person.create(arrayOfPeople), done);
}

// 3. Find every person whose name matches personName.
function findPeopleByName(personName, done) {
  return completeWithCallback(Person.find({ name: personName }), done);
}

// 4. Find one person whose favoriteFoods array contains the requested food.
function findOneByFood(food, done) {
  return completeWithCallback(
    Person.findOne({ favoriteFoods: food }),
    done
  );
}

// 5. Find a person by their MongoDB document ID.
function findPersonById(personId, done) {
  return completeWithCallback(Person.findById(personId), done);
}

// 6. Add "hamburger" to a person's favoriteFoods, then save the document.
function addFavoriteFood(personId, done) {
  const operation = Person.findById(personId).then((person) => {
    // Return a clear error if the supplied ID does not match a document.
    if (!person) {
      throw new Error(`No person found with ID: ${personId}`);
    }

    person.favoriteFoods.push('hamburger');
    return person.save();
  });

  return completeWithCallback(operation, done);
}

// 7. Find a person by name and update their age to 20.
// returnDocument: 'after' returns the updated document in current Mongoose.
function updatePersonAge(personName, done) {
  return completeWithCallback(
    Person.findOneAndUpdate(
      { name: personName },
      { $set: { age: 20 } },
      { returnDocument: 'after', runValidators: true }
    ),
    done
  );
}

// 8. Delete one person by ID.
// findByIdAndRemove() was removed; findByIdAndDelete() is its replacement.
function deletePerson(personId, done) {
  return completeWithCallback(Person.findByIdAndDelete(personId), done);
}

// 9. Delete all people named Mary.
// Model.remove() was removed; deleteMany() performs the requested operation.
function deleteMary(done) {
  return completeWithCallback(Person.deleteMany({ name: 'Mary' }), done);
}

// 10. Find burrito lovers, sort by name, keep two, and hide the age field.
function queryChain(done) {
  const operation = Person.find({ favoriteFoods: 'burritos' })
    .sort({ name: 1 })
    .limit(2)
    .select('-age')
    .exec();

  return completeWithCallback(operation, done);
}

module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  addFavoriteFood,
  updatePersonAge,
  deletePerson,
  deleteMary,
  queryChain
};
