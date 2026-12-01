const mongoArrQuestions = [
  // QUESTION 01
  {
    id: "basics",
    number: "01",
    title: "What is MongoDB?",
    description: [
      "MongoDB is a NoSQL, document-oriented database that stores data in flexible, JSON-like documents using BSON (Binary JSON).",
      "Unlike relational databases such as MySQL, MongoDB does not require a fixed table structure. It stores data in collections and documents.",
    ],
    table: {
      headers: ["MongoDB", "SQL Database"],
      rows: [
        ["Database", "Database"],
        ["Collection", "Table"],
        ["Document", "Row / Record"],
        ["Field", "Column"],
        ["_id", "Primary Key"],
      ],
    },
    examples: [
      {
        id: "example-document",
        number: "1",
        subtitle: "Example document",
        code: `{
  "_id": ObjectId("..."),
  "name": "Rahul",
  "age": 20,
  "status": "Active",
  "course": "MERN Stack"
}`,
        description: "A MongoDB document stores data in key-value pairs.",
      },
    ],
    tip: "MongoDB stores data in BSON documents rather than traditional rows and columns.",
  },

  // QUESTION 02
  {
    id: "find",
    number: "02",
    title: "How do you find documents in MongoDB?",
    description: [
      "The find() method is used to retrieve documents from a MongoDB collection based on specified conditions.",
    ],
    examples: [
      {
        id: "find-all",
        number: "1",
        subtitle: "Find all students",
        code: `db.students.find()`,
        description: "Returns all documents from the students collection.",
      },
      {
        id: "find-age",
        number: "2",
        subtitle: "Find students with age greater than 17",
        code: `db.students.find({
  age: { $gt: 17 }
})`,
        description:
          "This query returns students whose age is greater than 17.",
      },
      {
        id: "find-status",
        number: "3",
        subtitle: "Find students with a specific status",
        code: `db.students.find({
  status: "Active"
})`,
        description: "Returns students whose status is Active.",
      },
      {
        id: "find-equal-age",
        number: "4",
        subtitle: "Find students with age equal to 18",
        code: `db.students.find({
  age: 18
})`,
        description: "Returns students whose age is exactly 18.",
      },
    ],
    tip: "find() returns a cursor containing matching documents. Use findOne() when you need only one matching document.",
  },

  // QUESTION 03
  {
    id: "operators",
    number: "03",
    title: "What are comparison operators in MongoDB?",
    description: [
      "Comparison operators are used to compare field values and filter documents based on conditions.",
    ],
    table: {
      headers: ["Operator", "Meaning", "Example"],
      rows: [
        ["$gt", "Greater than", "age: 18"],
        ["$lt", "Less than", "age: 18"],
        ["$gte", "Greater than or equal", "age: 18"],
        ["$lte", "Less than or equal", "age: 18"],
        ["$eq", "Equal to", "age: 18"],
        ["$ne", "Not equal to", "age: 18"],
        ["$in", "Matches any value in array", "age: [18, 20]"],
        ["$nin", "Matches none of the values", "age: [18, 20]"],
      ],
    },
    examples: [
      {
        id: "comparison-practical",
        number: "1",
        subtitle: "Practical comparison operator examples",
        code: `// Greater than 17
db.students.find({
  age: { $gt: 17 }
});

// Less than 18
db.students.find({
  age: { $lt: 18 }
});

// Greater than or equal to 18
db.students.find({
  age: { $gte: 18 }
});

// Less than or equal to 18
db.students.find({
  age: { $lte: 18 }
});

// Not equal to 18
db.students.find({
  age: { $ne: 18 }
});

// Match multiple values
db.students.find({
  age: { $in: [18, 20, 22] }
});

// Exclude multiple values
db.students.find({
  age: { $nin: [18, 20] }
});`,
        description: "Examples of the main MongoDB comparison operators.",
      },
    ],
    tip: "Remember: $gt = Greater Than, $lt = Less Than, $gte = Greater Than or Equal, $lte = Less Than or Equal.",
  },

  // QUESTION 04
  {
    id: "count",
    number: "04",
    title: "How do you find the total number of documents in MongoDB?",
    description: [
      "MongoDB provides different methods to count documents in a collection.",
    ],
    examples: [
      {
        id: "count-all",
        number: "1",
        subtitle: "Count all students",
        code: `db.students.countDocuments()`,
        description: "Returns the total number of documents in the collection.",
      },
      {
        id: "count-greater",
        number: "2",
        subtitle: "Count students whose age is greater than 17",
        code: `db.students.countDocuments({
  age: { $gt: 17 }
})`,
        description: "Counts students whose age is greater than 17.",
      },
      {
        id: "count-less",
        number: "3",
        subtitle: "Count students whose age is less than 18",
        code: `db.students.countDocuments({
  age: { $lt: 18 }
})`,
        description: "Counts students whose age is less than 18.",
      },
      {
        id: "count-legacy",
        number: "4",
        subtitle: "Using the older count() method",
        code: `db.students.find().count()`,
        description: "An older counting approach.",
      },
      {
        id: "count-estimated",
        number: "5",
        subtitle: "Estimated total document count",
        code: `db.students.estimatedDocumentCount()`,
        description: "Returns an estimated collection-wide document count.",
      },
    ],
    table: {
      headers: ["Method", "Purpose"],
      rows: [
        ["countDocuments()", "Accurately counts matching documents."],
        [
          "estimatedDocumentCount()",
          "Provides an estimated collection count using metadata.",
        ],
        ["find().count()", "Legacy approach; prefer countDocuments()."],
      ],
    },
    tip: "Use countDocuments() when you need to count documents with or without filters. Use estimatedDocumentCount() for a fast collection-wide estimate.",
  },

  // QUESTION 05
  {
    id: "and",
    number: "05",
    title: "What is the $and operator in MongoDB?",
    description: [
      "The $and operator performs a logical AND operation on an array of expressions. All conditions must be true for a document to match.",
    ],
    examples: [
      {
        id: "and-example",
        number: "1",
        subtitle: "Using $and",
        code: `db.students.find({
  $and: [
    { age: { $gt: 17 } },
    { status: "Active" }
  ]
})`,
        description:
          "Returns students whose age is greater than 17 AND whose status is Active.",
      },
      {
        id: "and-implicit",
        number: "2",
        subtitle: "Using multiple conditions without $and",
        code: `db.students.find({
  age: { $gt: 17 },
  status: "Active"
})`,
        description:
          "MongoDB also supports implicit AND conditions. Both queries produce the same matching results for these independent conditions.",
      },
    ],
    note: "Both queries produce the same matching results for these independent conditions.",
  },

  // QUESTION 06
  {
    id: "ne",
    number: "06",
    title: "What is the $ne operator in MongoDB?",
    description: [
      "$ne means Not Equal. It selects documents where the specified field value is not equal to a given value.",
    ],
    examples: [
      {
        id: "ne-example",
        number: "1",
        subtitle: "Find students whose status is not Active",
        code: `db.students.find({
  status: { $ne: "Active" }
})`,
        description: "This query matches documents whose status is not Active.",
      },
      {
        id: "ne-and-count",
        number: "2",
        subtitle:
          "Practical interview question: Count students whose age is greater than 17 and status is not Active",
        code: `db.students.find({
  $and: [
    { age: { $gt: 17 } },
    { status: { $ne: "Active" } }
  ]
}).count()`,
        description: "Original query using $and and count().",
      },
      {
        id: "ne-recommended",
        number: "3",
        subtitle: "Recommended query",
        code: `db.students.countDocuments({
  age: { $gt: 17 },
  status: { $ne: "Active" }
})`,
        description: "Uses countDocuments() with implicit AND conditions.",
      },
      {
        id: "ne-exists",
        number: "4",
        subtitle: "Exclude documents without a status field",
        code: `db.students.find({
  status: {
    $exists: true,
    $ne: "Active"
  }
})`,
        description: "Combines $exists and $ne to require the status field.",
      },
    ],
    warning:
      "Important interview point: $ne can also match documents where the specified field does not exist. If you want to exclude documents without a status field, use $exists as well.",
  },

  // QUESTION 07
  {
    id: "crud",
    number: "07",
    title: "What are CRUD operations in MongoDB?",
    description: [
      "CRUD stands for Create, Read, Update and Delete. These are the four basic operations used to manage data in a database.",
    ],
    examples: [
      {
        id: "crud-create-one",
        number: "1",
        subtitle: "Create – Insert one document",
        code: `db.students.insertOne({
  name: "Rahul",
  age: 20,
  status: "Active"
});`,
        description: "Inserts one student document.",
      },
      {
        id: "crud-create-many",
        number: "2",
        subtitle: "Create – Insert multiple documents",
        code: `db.students.insertMany([
  { name: "Amit", age: 19 },
  { name: "Priya", age: 21 }
]);`,
        description: "Inserts multiple student documents.",
      },
      {
        id: "crud-read",
        number: "3",
        subtitle: "Read – Find documents",
        code: `db.students.find();`,
        description: "Retrieves documents from the collection.",
      },
      {
        id: "crud-update-one",
        number: "4",
        subtitle: "Update one document",
        code: `db.students.updateOne(
  { name: "Rahul" },
  { $set: { age: 21 } }
);`,
        description: "Updates the age of the matching student.",
      },
      {
        id: "crud-update-many",
        number: "5",
        subtitle: "Update multiple documents",
        code: `db.students.updateMany(
  { status: "Active" },
  { $set: { verified: true } }
);`,
        description: "Updates all matching active students.",
      },
      {
        id: "crud-delete-one",
        number: "6",
        subtitle: "Delete one document",
        code: `db.students.deleteOne({
  name: "Rahul"
});`,
        description: "Deletes one matching document.",
      },
      {
        id: "crud-delete-many",
        number: "7",
        subtitle: "Delete multiple documents",
        code: `db.students.deleteMany({
  status: "Inactive"
});`,
        description: "Deletes all matching inactive students.",
      },
    ],
    tip: "CRUD = Create, Read, Update and Delete. These are the foundation of database operations.",
  },

  // QUESTION 08
  {
    id: "logical",
    number: "08",
    title: "What are logical operators in MongoDB?",
    description: [
      "Logical operators combine multiple conditions to filter documents.",
    ],
    table: {
      headers: ["Operator", "Meaning"],
      rows: [
        ["$and", "All conditions must be true."],
        ["$or", "At least one condition must be true."],
        ["$not", "Inverts the effect of a query expression."],
        ["$nor", "None of the conditions should match."],
      ],
    },
    examples: [
      {
        id: "logical-and",
        number: "1",
        subtitle: "$and example",
        code: `db.students.find({
  $and: [
    { age: { $gt: 17 } },
    { status: "Active" }
  ]
})`,
        description: "Matches documents where all conditions are true.",
      },
      {
        id: "logical-or",
        number: "2",
        subtitle: "$or example",
        code: `db.students.find({
  $or: [
    { age: 18 },
    { status: "Active" }
  ]
})`,
        description: "Matches documents where at least one condition is true.",
      },
      {
        id: "logical-not",
        number: "3",
        subtitle: "$not example",
        code: `db.students.find({
  age: { $not: { $gt: 18 } }
})`,
        description: "Inverts the specified query expression.",
      },
      {
        id: "logical-nor",
        number: "4",
        subtitle: "$nor example",
        code: `db.students.find({
  $nor: [
    { age: 18 },
    { status: "Active" }
  ]
})`,
        description:
          "Matches documents that do not match any of the given conditions.",
      },
    ],
  },

  // QUESTION 09
  {
    id: "sort",
    number: "09",
    title: "What are sort(), limit() and skip() in MongoDB?",
    description: [
      "These methods are commonly used for sorting documents and implementing pagination.",
    ],
    examples: [
      {
        id: "sort-example",
        number: "1",
        subtitle: "sort()",
        code: `// Ascending order
db.students.find().sort({ age: 1 });

// Descending order
db.students.find().sort({ age: -1 });`,
        description: "Sorts documents in ascending or descending order.",
      },
      {
        id: "limit-example",
        number: "2",
        subtitle: "limit()",
        code: `db.students.find().limit(5);`,
        description: "Restricts the maximum number of documents returned.",
      },
      {
        id: "skip-example",
        number: "3",
        subtitle: "skip()",
        code: `db.students.find().skip(5);`,
        description: "Skips a specified number of documents.",
      },
      {
        id: "pagination-example",
        number: "4",
        subtitle: "Pagination example",
        code: `const page = 2;
const limit = 10;
const skip = (page - 1) * limit;

db.students
  .find()
  .skip(skip)
  .limit(limit);`,
        description:
          "Calculates the number of documents to skip for page-based pagination.",
      },
    ],
    tip: "sort() orders the results, skip() skips records, and limit() controls how many documents are returned.",
  },

  // QUESTION 10
  {
    id: "projection",
    number: "10",
    title: "What is Projection in MongoDB?",
    description: [
      "Projection is used to specify which fields should be included or excluded from the returned documents.",
    ],
    examples: [
      {
        id: "projection-include",
        number: "1",
        subtitle: "Include specific fields",
        code: `db.students.find(
  {},
  {
    name: 1,
    age: 1
  }
)`,
        description:
          "Returns only the selected fields, along with _id by default.",
      },
      {
        id: "projection-exclude",
        number: "2",
        subtitle: "Exclude a specific field",
        code: `db.students.find(
  {},
  {
    status: 0
  }
)`,
        description: "Returns documents without the status field.",
      },
      {
        id: "projection-id",
        number: "3",
        subtitle: "Exclude the _id field",
        code: `db.students.find(
  {},
  {
    name: 1,
    age: 1,
    _id: 0
  }
)`,
        description: "Returns name and age without the _id field.",
      },
    ],
    note: "The _id field is included by default. You can exclude it explicitly using _id: 0 when using inclusion projection.",
  },

  // QUESTION 11
  {
    id: "arrays",
    number: "11",
    title: "How do you query array fields in MongoDB?",
    description: [
      "MongoDB supports array fields and provides special operators to search inside arrays.",
    ],
    examples: [
      {
        id: "array-all",
        number: "1",
        subtitle: "$all operator",
        code: `db.students.find({
  skills: {
    $all: ["JavaScript", "React"]
  }
})`,
        description: "Matches arrays containing all specified elements.",
      },
      {
        id: "array-size",
        number: "2",
        subtitle: "$size operator",
        code: `db.students.find({
  skills: { $size: 3 }
})`,
        description: "Matches arrays having an exact number of elements.",
      },
      {
        id: "array-elemmatch",
        number: "3",
        subtitle: "$elemMatch operator",
        code: `db.students.find({
  marks: {
    $elemMatch: {
      subject: "Math",
      score: { $gt: 80 }
    }
  }
})`,
        description:
          "Matches arrays containing at least one element satisfying all specified conditions.",
      },
    ],
    tip: "Remember $all, $size and $elemMatch for array-based MongoDB interview questions.",
  },

  // QUESTION 12
  {
    id: "aggregation",
    number: "12",
    title: "What is Aggregation in MongoDB?",
    description: [
      "Aggregation is used to process documents and perform calculations, grouping, filtering and data transformation.",
      "Aggregation uses a pipeline containing multiple stages.",
    ],
    table: {
      headers: ["Stage", "Purpose"],
      rows: [
        ["$match", "Filters documents."],
        ["$group", "Groups documents and calculates values."],
        ["$sort", "Sorts documents."],
        ["$project", "Selects or transforms fields."],
        ["$limit", "Limits the number of results."],
        ["$skip", "Skips documents."],
        ["$lookup", "Performs a join-like operation."],
        ["$unwind", "Deconstructs an array field."],
      ],
    },
    examples: [
      {
        id: "aggregation-average",
        number: "1",
        subtitle: "Find average age of students",
        code: `db.students.aggregate([
  {
    $group: {
      _id: null,
      averageAge: { $avg: "$age" }
    }
  }
])`,
        description: "Calculates the average age of all students.",
      },
      {
        id: "aggregation-status",
        number: "2",
        subtitle: "Count students by status",
        code: `db.students.aggregate([
  {
    $group: {
      _id: "$status",
      totalStudents: { $sum: 1 }
    }
  }
])`,
        description: "Groups students by status and counts each group.",
      },
      {
        id: "aggregation-filter-sort",
        number: "3",
        subtitle: "Filter and sort students",
        code: `db.students.aggregate([
  {
    $match: {
      age: { $gt: 17 }
    }
  },
  {
    $sort: {
      age: -1
    }
  }
])`,
        description:
          "Filters students older than 17 and sorts them by age in descending order.",
      },
    ],
  },

  // QUESTION 13
  {
    id: "indexing",
    number: "13",
    title: "What is Indexing in MongoDB?",
    description: [
      "An index is a special data structure that stores a smaller portion of a collection's data in an ordered form to make queries faster.",
      "Without indexes, MongoDB may need to scan every document in a collection to find matching records.",
    ],
    examples: [
      {
        id: "index-ascending",
        number: "1",
        subtitle: "Create an index",
        code: `db.students.createIndex({
  age: 1
})`,
        description: "Here, 1 means ascending index order.",
      },
      {
        id: "index-descending",
        number: "2",
        subtitle: "Create a descending index",
        code: `db.students.createIndex({
  age: -1
})`,
        description: "Creates an index in descending order.",
      },
      {
        id: "index-view",
        number: "3",
        subtitle: "View indexes",
        code: `db.students.getIndexes()`,
        description: "Displays indexes created on the collection.",
      },
      {
        id: "index-delete",
        number: "4",
        subtitle: "Delete an index",
        code: `db.students.dropIndex("age_1")`,
        description: "Removes the specified index.",
      },
    ],
    warning:
      "Indexes improve query performance, but they consume storage and add overhead to insert, update and delete operations.",
  },
];

export default mongoArrQuestions;
