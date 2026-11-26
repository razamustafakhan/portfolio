import React from "react";
import { Link } from "react-router-dom";
import {
  FaDatabase,
  FaArrowLeft,
  FaArrowRight,
  FaCode,
  FaBookOpen,
  FaCheckCircle,
  FaTerminal,
  FaLightbulb,
  FaLayerGroup,
} from "react-icons/fa";

import "./mongodb.css";
import Navbar from "../../../components/navbar/Navbar";
import Footer from "../../../components/footer/Footer";

const Mongodbpage = () => {
  const questions = [
    { id: "basics", title: "MongoDB Basics" },
    { id: "find", title: "Find Documents" },
    { id: "operators", title: "Comparison Operators" },
    { id: "count", title: "Count Documents" },
    { id: "and", title: "$and Operator" },
    { id: "ne", title: "$ne Operator" },
    { id: "crud", title: "CRUD Operations" },
    { id: "logical", title: "Logical Operators" },
    { id: "sort", title: "Sort, Limit & Skip" },
    { id: "projection", title: "Projection" },
    { id: "arrays", title: "Array Queries" },
    { id: "aggregation", title: "Aggregation" },
    { id: "indexing", title: "Indexing" },
  ];

  return (
    <div className="mongodb-page">
      <Navbar />

      <main className="mongodb-container">
        {/* PAGE HEADER */}
        <section className="mongo-hero">
          <div className="mongo-hero-content">
            <span className="mongo-badge">
              <FaDatabase /> DATABASE INTERVIEW PREPARATION
            </span>

            <h1>
              MongoDB <span>Interview Questions</span>
            </h1>

            <p>
              Master MongoDB from fundamentals to advanced queries. Learn
              operators, document filtering, aggregation, indexing and
              real-world database concepts with practical examples.
            </p>

            <div className="mongo-hero-tags">
              <span>MongoDB</span>
              <span>NoSQL Database</span>
              <span>Practical Queries</span>
            </div>
          </div>

          <div className="mongo-hero-icon">
            <FaDatabase />
          </div>
        </section>

        {/* QUICK INFORMATION */}
        <section className="mongo-overview">
          <div className="overview-card">
            <FaBookOpen />
            <div>
              <h3>13 Topics</h3>
              <p>Learning sections</p>
            </div>
          </div>

          <div className="overview-card">
            <FaCode />
            <div>
              <h3>Practical</h3>
              <p>Query examples</p>
            </div>
          </div>

          <div className="overview-card">
            <FaTerminal />
            <div>
              <h3>Interview</h3>
              <p>Important concepts</p>
            </div>
          </div>
        </section>

        {/* PAGE CONTENT */}
        <div className="mongo-layout">
          {/* SIDEBAR */}
          <aside className="mongo-sidebar">
            <div className="sidebar-heading">
              <FaLayerGroup />
              <h3>MongoDB Topics</h3>
            </div>

            <nav>
              {questions.map((question, index) => (
                <a
                  href={`#${question.id}`}
                  key={question.id}
                  className="mongo-sidebar-link"
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {question.title}
                </a>
              ))}
            </nav>

            <div className="sidebar-note">
              <FaLightbulb />
              <p>
                Practice every query yourself to improve your MongoDB skills.
              </p>
            </div>
          </aside>

          {/* MAIN QUESTIONS */}
          <div className="mongo-content">
            {/* QUESTION 1 */}
            <section className="mongo-question" id="basics">
              <QuestionHeading number="01">What is MongoDB?</QuestionHeading>

              <p>
                <strong>MongoDB</strong> is a NoSQL, document-oriented database
                that stores data in flexible, JSON-like documents using BSON
                (Binary JSON).
              </p>

              <p>
                Unlike relational databases such as MySQL, MongoDB does not
                require a fixed table structure. It stores data in collections
                and documents.
              </p>

              <div className="mongo-subtitle">MongoDB terminology</div>

              <div className="mongo-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>MongoDB</th>
                      <th>SQL Database</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Database</td>
                      <td>Database</td>
                    </tr>
                    <tr>
                      <td>Collection</td>
                      <td>Table</td>
                    </tr>
                    <tr>
                      <td>Document</td>
                      <td>Row / Record</td>
                    </tr>
                    <tr>
                      <td>Field</td>
                      <td>Column</td>
                    </tr>
                    <tr>
                      <td>_id</td>
                      <td>Primary Key</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mongo-subtitle">Example document</div>

              <CodeExample>
                {`{
  "_id": ObjectId("..."),
  "name": "Rahul",
  "age": 20,
  "status": "Active",
  "course": "MERN Stack"
}`}
              </CodeExample>

              <InterviewTip>
                MongoDB stores data in BSON documents rather than traditional
                rows and columns.
              </InterviewTip>
            </section>

            {/* QUESTION 2 */}
            <section className="mongo-question" id="find">
              <QuestionHeading number="02">
                How do you find documents in MongoDB?
              </QuestionHeading>

              <p>
                The <strong>find()</strong> method is used to retrieve documents
                from a MongoDB collection based on specified conditions.
              </p>

              <div className="mongo-subtitle">1. Find all students</div>

              <CodeExample>{`db.students.find()`}</CodeExample>

              <p>Returns all documents from the students collection.</p>

              <div className="mongo-subtitle">
                2. Find students with age greater than 17
              </div>

              <CodeExample>
                {`db.students.find({
  age: { $gt: 17 }
})`}
              </CodeExample>

              <p>This query returns students whose age is greater than 17.</p>

              <div className="mongo-subtitle">
                3. Find students with a specific status
              </div>

              <CodeExample>
                {`db.students.find({
  status: "Active"
})`}
              </CodeExample>

              <div className="mongo-subtitle">
                4. Find students with age equal to 18
              </div>

              <CodeExample>
                {`db.students.find({
  age: 18
})`}
              </CodeExample>

              <InterviewTip>
                find() returns a cursor containing matching documents. Use
                findOne() when you need only one matching document.
              </InterviewTip>
            </section>

            {/* QUESTION 3 */}
            <section className="mongo-question" id="operators">
              <QuestionHeading number="03">
                What are comparison operators in MongoDB?
              </QuestionHeading>

              <p>
                Comparison operators are used to compare field values and filter
                documents based on conditions.
              </p>

              <div className="mongo-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Operator</th>
                      <th>Meaning</th>
                      <th>Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <code>$gt</code>
                      </td>
                      <td>Greater than</td>
                      <td>age: 18</td>
                    </tr>
                    <tr>
                      <td>
                        <code>$lt</code>
                      </td>
                      <td>Less than</td>
                      <td>age: 18</td>
                    </tr>
                    <tr>
                      <td>
                        <code>$gte</code>
                      </td>
                      <td>Greater than or equal</td>
                      <td>age: 18</td>
                    </tr>
                    <tr>
                      <td>
                        <code>$lte</code>
                      </td>
                      <td>Less than or equal</td>
                      <td>age: 18</td>
                    </tr>
                    <tr>
                      <td>
                        <code>$eq</code>
                      </td>
                      <td>Equal to</td>
                      <td>age: 18</td>
                    </tr>
                    <tr>
                      <td>
                        <code>$ne</code>
                      </td>
                      <td>Not equal to</td>
                      <td>age: 18</td>
                    </tr>
                    <tr>
                      <td>
                        <code>$in</code>
                      </td>
                      <td>Matches any value in array</td>
                      <td>age: [18, 20]</td>
                    </tr>
                    <tr>
                      <td>
                        <code>$nin</code>
                      </td>
                      <td>Matches none of the values</td>
                      <td>age: [18, 20]</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mongo-subtitle">Practical examples</div>

              <CodeExample>
                {`// Greater than 17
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
});`}
              </CodeExample>

              <InterviewTip>
                Remember: $gt = Greater Than, $lt = Less Than, $gte = Greater
                Than or Equal, $lte = Less Than or Equal.
              </InterviewTip>
            </section>

            {/* QUESTION 4 */}
            <section className="mongo-question" id="count">
              <QuestionHeading number="04">
                How do you find the total number of documents in MongoDB?
              </QuestionHeading>

              <p>
                MongoDB provides different methods to count documents in a
                collection.
              </p>

              <div className="mongo-subtitle">1. Count all students</div>

              <CodeExample>{`db.students.countDocuments()`}</CodeExample>

              <p>
                Returns the total number of documents matching the collection.
              </p>

              <div className="mongo-subtitle">
                2. Count students whose age is greater than 17
              </div>

              <CodeExample>
                {`db.students.countDocuments({
  age: { $gt: 17 }
})`}
              </CodeExample>

              <div className="mongo-subtitle">
                3. Count students whose age is less than 18
              </div>

              <CodeExample>
                {`db.students.countDocuments({
  age: { $lt: 18 }
})`}
              </CodeExample>

              <div className="mongo-subtitle">
                4. Using the older count() method
              </div>

              <CodeExample>{`db.students.find().count()`}</CodeExample>

              <div className="mongo-subtitle">
                5. Estimated total document count
              </div>

              <CodeExample>
                {`db.students.estimatedDocumentCount()`}
              </CodeExample>

              <div className="mongo-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Method</th>
                      <th>Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>countDocuments()</td>
                      <td>Accurately counts matching documents.</td>
                    </tr>
                    <tr>
                      <td>estimatedDocumentCount()</td>
                      <td>
                        Provides an estimated collection count using metadata.
                      </td>
                    </tr>
                    <tr>
                      <td>find().count()</td>
                      <td>Legacy approach; prefer countDocuments().</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <InterviewTip>
                Use countDocuments() when you need to count documents with or
                without filters. Use estimatedDocumentCount() for a fast
                collection-wide estimate.
              </InterviewTip>
            </section>

            {/* QUESTION 5 */}
            <section className="mongo-question" id="and">
              <QuestionHeading number="05">
                What is the $and operator in MongoDB?
              </QuestionHeading>

              <p>
                The <strong>$and</strong> operator performs a logical AND
                operation on an array of expressions. All conditions must be
                true for a document to match.
              </p>

              <div className="mongo-subtitle">Example</div>

              <CodeExample>
                {`db.students.find({
  $and: [
    { age: { $gt: 17 } },
    { status: "Active" }
  ]
})`}
              </CodeExample>

              <p>
                This query returns students whose age is greater than 17 AND
                whose status is Active.
              </p>

              <div className="mongo-subtitle">
                Can we use multiple conditions without $and?
              </div>

              <p>Yes! MongoDB supports implicit AND conditions.</p>

              <CodeExample>
                {`db.students.find({
  age: { $gt: 17 },
  status: "Active"
})`}
              </CodeExample>

              <div className="mongo-note">
                Both queries produce the same matching results for these
                independent conditions.
              </div>
            </section>

            {/* QUESTION 6 */}
            <section className="mongo-question" id="ne">
              <QuestionHeading number="06">
                What is the $ne operator in MongoDB?
              </QuestionHeading>

              <p>
                <strong>$ne</strong> means Not Equal. It selects documents where
                the specified field value is not equal to a given value.
              </p>

              <div className="mongo-subtitle">Example</div>

              <CodeExample>
                {`db.students.find({
  status: { $ne: "Active" }
})`}
              </CodeExample>

              <p>This query matches documents whose status is not Active.</p>

              <div className="mongo-subtitle">
                Practical interview question: Count students whose age is
                greater than 17 and status is not Active.
              </div>

              <p>
                <strong>Original query with $and:</strong>
              </p>

              <CodeExample>
                {`db.students.find({
  $and: [
    { age: { $gt: 17 } },
    { status: { $ne: "Active" } }
  ]
}).count()`}
              </CodeExample>

              <p>
                <strong>Recommended query:</strong>
              </p>

              <CodeExample>
                {`db.students.countDocuments({
  age: { $gt: 17 },
  status: { $ne: "Active" }
})`}
              </CodeExample>

              <div className="mongo-warning">
                <strong>Important interview point:</strong>
                <p>
                  $ne can also match documents where the specified field does
                  not exist. If you want to exclude documents without a status
                  field, use $exists as well.
                </p>
              </div>

              <CodeExample>
                {`db.students.find({
  status: {
    $exists: true,
    $ne: "Active"
  }
})`}
              </CodeExample>
            </section>

            {/* QUESTION 7 */}
            <section className="mongo-question" id="crud">
              <QuestionHeading number="07">
                What are CRUD operations in MongoDB?
              </QuestionHeading>

              <p>
                CRUD stands for Create, Read, Update and Delete. These are the
                four basic operations used to manage data in a database.
              </p>

              <div className="mongo-subtitle">1. Create – Insert documents</div>

              <CodeExample>
                {`db.students.insertOne({
  name: "Rahul",
  age: 20,
  status: "Active"
});`}
              </CodeExample>

              <CodeExample>
                {`db.students.insertMany([
  { name: "Amit", age: 19 },
  { name: "Priya", age: 21 }
]);`}
              </CodeExample>

              <div className="mongo-subtitle">2. Read – Find documents</div>

              <CodeExample>{`db.students.find();`}</CodeExample>

              <div className="mongo-subtitle">3. Update – Modify documents</div>

              <CodeExample>
                {`db.students.updateOne(
  { name: "Rahul" },
  { $set: { age: 21 } }
);`}
              </CodeExample>

              <CodeExample>
                {`db.students.updateMany(
  { status: "Active" },
  { $set: { verified: true } }
);`}
              </CodeExample>

              <div className="mongo-subtitle">4. Delete – Remove documents</div>

              <CodeExample>
                {`db.students.deleteOne({
  name: "Rahul"
});`}
              </CodeExample>

              <CodeExample>
                {`db.students.deleteMany({
  status: "Inactive"
});`}
              </CodeExample>

              <InterviewTip>
                CRUD = Create, Read, Update and Delete. These are the foundation
                of database operations.
              </InterviewTip>
            </section>

            {/* QUESTION 8 */}
            <section className="mongo-question" id="logical">
              <QuestionHeading number="08">
                What are logical operators in MongoDB?
              </QuestionHeading>

              <p>
                Logical operators combine multiple conditions to filter
                documents.
              </p>

              <div className="mongo-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Operator</th>
                      <th>Meaning</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>$and</td>
                      <td>All conditions must be true.</td>
                    </tr>
                    <tr>
                      <td>$or</td>
                      <td>At least one condition must be true.</td>
                    </tr>
                    <tr>
                      <td>$not</td>
                      <td>Inverts the effect of a query expression.</td>
                    </tr>
                    <tr>
                      <td>$nor</td>
                      <td>None of the conditions should match.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mongo-subtitle">$and example</div>

              <CodeExample>
                {`db.students.find({
  $and: [
    { age: { $gt: 17 } },
    { status: "Active" }
  ]
})`}
              </CodeExample>

              <div className="mongo-subtitle">$or example</div>

              <CodeExample>
                {`db.students.find({
  $or: [
    { age: 18 },
    { status: "Active" }
  ]
})`}
              </CodeExample>

              <div className="mongo-subtitle">$not example</div>

              <CodeExample>
                {`db.students.find({
  age: { $not: { $gt: 18 } }
})`}
              </CodeExample>

              <div className="mongo-subtitle">$nor example</div>

              <CodeExample>
                {`db.students.find({
  $nor: [
    { age: 18 },
    { status: "Active" }
  ]
})`}
              </CodeExample>
            </section>

            {/* QUESTION 9 */}
            <section className="mongo-question" id="sort">
              <QuestionHeading number="09">
                What are sort(), limit() and skip() in MongoDB?
              </QuestionHeading>

              <p>
                These methods are commonly used for sorting documents and
                implementing pagination.
              </p>

              <div className="mongo-subtitle">1. sort()</div>
              <p>Sorts documents in ascending or descending order.</p>

              <CodeExample>
                {`// Ascending order
db.students.find().sort({ age: 1 });

// Descending order
db.students.find().sort({ age: -1 });`}
              </CodeExample>

              <div className="mongo-subtitle">2. limit()</div>
              <p>Restricts the maximum number of documents returned.</p>

              <CodeExample>{`db.students.find().limit(5);`}</CodeExample>

              <div className="mongo-subtitle">3. skip()</div>
              <p>Skips a specified number of documents.</p>

              <CodeExample>{`db.students.find().skip(5);`}</CodeExample>

              <div className="mongo-subtitle">4. Pagination example</div>

              <CodeExample>
                {`const page = 2;
const limit = 10;
const skip = (page - 1) * limit;

db.students
  .find()
  .skip(skip)
  .limit(limit);`}
              </CodeExample>

              <InterviewTip>
                sort() orders the results, skip() skips records, and limit()
                controls how many documents are returned.
              </InterviewTip>
            </section>

            {/* QUESTION 10 */}
            <section className="mongo-question" id="projection">
              <QuestionHeading number="10">
                What is Projection in MongoDB?
              </QuestionHeading>

              <p>
                Projection is used to specify which fields should be included or
                excluded from the returned documents.
              </p>

              <div className="mongo-subtitle">Include specific fields</div>

              <CodeExample>
                {`db.students.find(
  {},
  {
    name: 1,
    age: 1
  }
)`}
              </CodeExample>

              <div className="mongo-subtitle">Exclude a specific field</div>

              <CodeExample>
                {`db.students.find(
  {},
  {
    status: 0
  }
)`}
              </CodeExample>

              <div className="mongo-note">
                The _id field is included by default. You can exclude it
                explicitly using _id: 0 when using inclusion projection.
              </div>

              <CodeExample>
                {`db.students.find(
  {},
  {
    name: 1,
    age: 1,
    _id: 0
  }
)`}
              </CodeExample>
            </section>

            {/* QUESTION 11 */}
            <section className="mongo-question" id="arrays">
              <QuestionHeading number="11">
                How do you query array fields in MongoDB?
              </QuestionHeading>

              <p>
                MongoDB supports array fields and provides special operators to
                search inside arrays.
              </p>

              <div className="mongo-subtitle">$all operator</div>
              <p>Matches arrays containing all specified elements.</p>

              <CodeExample>
                {`db.students.find({
  skills: {
    $all: ["JavaScript", "React"]
  }
})`}
              </CodeExample>

              <div className="mongo-subtitle">$size operator</div>
              <p>Matches arrays having an exact number of elements.</p>

              <CodeExample>
                {`db.students.find({
  skills: { $size: 3 }
})`}
              </CodeExample>

              <div className="mongo-subtitle">$elemMatch operator</div>
              <p>
                Matches arrays containing at least one element satisfying all
                specified conditions.
              </p>

              <CodeExample>
                {`db.students.find({
  marks: {
    $elemMatch: {
      subject: "Math",
      score: { $gt: 80 }
    }
  }
})`}
              </CodeExample>

              <InterviewTip>
                Remember $all, $size and $elemMatch for array-based MongoDB
                interview questions.
              </InterviewTip>
            </section>

            {/* QUESTION 12 */}
            <section className="mongo-question" id="aggregation">
              <QuestionHeading number="12">
                What is Aggregation in MongoDB?
              </QuestionHeading>

              <p>
                Aggregation is used to process documents and perform
                calculations, grouping, filtering and data transformation.
              </p>

              <p>Aggregation uses a pipeline containing multiple stages.</p>

              <div className="mongo-subtitle">Important aggregation stages</div>

              <div className="mongo-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Stage</th>
                      <th>Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>$match</td>
                      <td>Filters documents.</td>
                    </tr>
                    <tr>
                      <td>$group</td>
                      <td>Groups documents and calculates values.</td>
                    </tr>
                    <tr>
                      <td>$sort</td>
                      <td>Sorts documents.</td>
                    </tr>
                    <tr>
                      <td>$project</td>
                      <td>Selects or transforms fields.</td>
                    </tr>
                    <tr>
                      <td>$limit</td>
                      <td>Limits the number of results.</td>
                    </tr>
                    <tr>
                      <td>$skip</td>
                      <td>Skips documents.</td>
                    </tr>
                    <tr>
                      <td>$lookup</td>
                      <td>Performs a join-like operation.</td>
                    </tr>
                    <tr>
                      <td>$unwind</td>
                      <td>Deconstructs an array field.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mongo-subtitle">
                Example: Find average age of students
              </div>

              <CodeExample>
                {`db.students.aggregate([
  {
    $group: {
      _id: null,
      averageAge: { $avg: "$age" }
    }
  }
])`}
              </CodeExample>

              <div className="mongo-subtitle">
                Example: Count students by status
              </div>

              <CodeExample>
                {`db.students.aggregate([
  {
    $group: {
      _id: "$status",
      totalStudents: { $sum: 1 }
    }
  }
])`}
              </CodeExample>

              <div className="mongo-subtitle">
                Example: Filter and sort students
              </div>

              <CodeExample>
                {`db.students.aggregate([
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
])`}
              </CodeExample>
            </section>

            {/* QUESTION 13 */}
            <section className="mongo-question" id="indexing">
              <QuestionHeading number="13">
                What is Indexing in MongoDB?
              </QuestionHeading>

              <p>
                An index is a special data structure that stores a smaller
                portion of a collection's data in an ordered form to make
                queries faster.
              </p>

              <p>
                Without indexes, MongoDB may need to scan every document in a
                collection to find matching records.
              </p>

              <div className="mongo-subtitle">Create an index</div>

              <CodeExample>
                {`db.students.createIndex({
  age: 1
})`}
              </CodeExample>

              <p>Here, 1 means ascending index order.</p>

              <div className="mongo-subtitle">Create a descending index</div>

              <CodeExample>
                {`db.students.createIndex({
  age: -1
})`}
              </CodeExample>

              <div className="mongo-subtitle">View indexes</div>

              <CodeExample>{`db.students.getIndexes()`}</CodeExample>

              <div className="mongo-subtitle">Delete an index</div>

              <CodeExample>{`db.students.dropIndex("age_1")`}</CodeExample>

              <div className="mongo-warning">
                <strong>Important:</strong>
                <p>
                  Indexes improve query performance, but they consume storage
                  and add overhead to insert, update and delete operations.
                </p>
              </div>
            </section>

            {/* FINAL REVISION */}
            <section className="mongo-revision">
              <div className="revision-icon">
                <FaCheckCircle />
              </div>

              <div>
                <h2>MongoDB Revision Completed!</h2>
                <p>
                  Revise the operators, practice queries and understand how
                  every method works before your interview.
                </p>
              </div>
            </section>

            {/* BACK BUTTON */}
            <div className="mongo-back">
              <Link to="/interview-preparation">
                <FaArrowLeft /> Back to Interview Preparation
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

/* REUSABLE COMPONENTS */

const QuestionHeading = ({ number, children }) => (
  <h2 className="mongo-question-heading">
    <span>{number}</span>
    {children}
  </h2>
);

const CodeExample = ({ children }) => (
  <pre className="mongo-code">
    <div className="code-topbar">
      <div className="code-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <span>MongoDB Query</span>
    </div>
    <code>{children.trim()}</code>
  </pre>
);

const InterviewTip = ({ children }) => (
  <div className="mongo-interview-tip">
    <FaLightbulb />
    <p>{children}</p>
  </div>
);

export default Mongodbpage;
