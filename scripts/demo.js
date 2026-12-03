const {
  connectDB,
  disconnectDB,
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
} = require('../index');

// Convert the checkpoint's done(error, data) callbacks into Promises for this demo.
function runOperation(operation, ...args) {
  return new Promise((resolve, reject) => {
    operation(...args, (error, data) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(data);
    });
  });
}

async function runDemo() {
  try {
    await connectDB();

    console.log('\n1. Create and save one person');
    const savedPerson = await runOperation(createAndSavePerson);
    console.log(savedPerson);

    console.log('\n2. Create several people');
    const people = await runOperation(createManyPeople, [
      { name: 'Mary', age: 25, favoriteFoods: ['salad', 'burritos'] },
      { name: 'John', age: 35, favoriteFoods: ['burritos', 'tacos'] },
      { name: 'Sarah', age: 27, favoriteFoods: ['sushi', 'burritos'] },
      { name: 'Paul', age: 41, favoriteFoods: ['pizza'] }
    ]);
    console.log(`Created ${people.length} people.`);

    console.log('\n3. Find people named John');
    console.log(await runOperation(findPeopleByName, 'John'));

    console.log('\n4. Find one person who likes burritos');
    console.log(await runOperation(findOneByFood, 'burritos'));

    console.log('\n5. Find the first saved person by ID');
    console.log(await runOperation(findPersonById, String(savedPerson._id)));

    console.log('\n6. Add hamburger to that person and save');
    console.log(await runOperation(addFavoriteFood, String(savedPerson._id)));

    console.log('\n7. Update the age of a person named John to 20');
    console.log(await runOperation(updatePersonAge, 'John'));

    console.log('\n8. Delete the first saved person by ID');
    console.log(await runOperation(deletePerson, String(savedPerson._id)));

    console.log('\n9. Delete all people named Mary');
    console.log(await runOperation(deleteMary));

    console.log('\n10. Query burrito lovers (sort, limit, hide age)');
    console.log(await runOperation(queryChain));

    console.log('\nDemo completed successfully.');
  } catch (error) {
    console.error('Demo failed:', error);
    process.exitCode = 1;
  } finally {
    await disconnectDB();
  }
}

runDemo();
