const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  course: String,
});
const Student = mongoose.model('StudentCrud', studentSchema, 'students');

async function runCRUD() {
  try {
    await mongoose.connect('mongodb://localhost:27017/studentDB');
    console.log('MongoDB connected');

    // Remove only this practical's tagged records to make reruns predictable.
    await Student.deleteMany({ course: 'FSD-Experiment-8' });

    // INSERT five student records
    const inserted = await Student.insertMany([
      { name: 'Aarav', age: 21, course: 'FSD-Experiment-8' },
      { name: 'Diya', age: 19, course: 'FSD-Experiment-8' },
      { name: 'Kabir', age: 22, course: 'FSD-Experiment-8' },
      { name: 'Meera', age: 20, course: 'FSD-Experiment-8' },
      { name: 'Rohan', age: 23, course: 'FSD-Experiment-8' },
    ]);
    console.log('Inserted 5 student records:', inserted.length);

    // FIND all students older than 20
    const olderStudents = await Student.find({ age: { $gt: 20 }, course: 'FSD-Experiment-8' });
    console.log('Students older than 20:', olderStudents);

    // UPDATE a student's age using $set
    const updated = await Student.updateOne(
      { name: 'Diya', course: 'FSD-Experiment-8' },
      { $set: { age: 21 } }
    );
    console.log('Updated student age:', updated.modifiedCount);

    // DELETE one student
    const deleted = await Student.deleteOne({ name: 'Rohan', course: 'FSD-Experiment-8' });
    console.log('Deleted student:', deleted.deletedCount);
  } catch (error) {
    console.error('CRUD operation failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

runCRUD();
