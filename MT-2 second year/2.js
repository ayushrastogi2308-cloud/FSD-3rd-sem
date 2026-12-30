use('studentDB');
try {
  db.createCollection('students');
} catch (error) {
  if (error.codeName !== 'NamespaceExists') throw error;
  print('Collection students already exists.');
}
db.students.insertOne({
  rollNo: 101,
  name: 'Amit Sharma',
  branch: 'CSE',
  semester: 3
});
show collections;
db.students.find();
