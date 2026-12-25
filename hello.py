// ==========================================
// MONGODB COMPLETE NEXT LECTURE
// Array + String + Arithmetic + Conditional
// Element + Evaluation + Date + Aggregation
// ==========================================


// DATABASE
use collegeDB


// ==========================================
// SAMPLE DATA
// ==========================================

db.students.insertMany([
    {
        name: "Amit Patel",
        age: 21,
        course: "Python",
        marks: 85,
        skills: ["Python", "MongoDB", "Django"],
        email: "amit@gmail.com",
        city: "Ahmedabad",
        fees: 25000,
        joiningDate: new Date("2025-01-15")
    },

    {
        name: "Neha Shah",
        age: 22,
        course: "Java",
        marks: 72,
        skills: ["Java", "SQL", "Spring"],
        email: "neha@gmail.com",
        city: "Surat",
        fees: 30000,
        joiningDate: new Date("2025-03-20")
    },

    {
        name: "Rahul Patel",
        age: 20,
        course: "Python",
        marks: 91,
        skills: ["Python", "MongoDB", "Flask"],
        email: "rahul@gmail.com",
        city: "Ahmedabad",
        fees: 28000,
        joiningDate: new Date("2025-02-10")
    },

    {
        name: "Priya Mehta",
        age: 23,
        course: "JavaScript",
        marks: 65,
        skills: ["JavaScript", "React", "Node"],
        email: "priya@gmail.com",
        city: "Vadodara",
        fees: 32000,
        joiningDate: new Date("2025-04-05")
    },

    {
        name: "Karan Shah",
        age: 21,
        course: "Python",
        marks: 45,
        skills: ["Python", "SQL"],
        city: "Rajkot",
        fees: 22000,
        joiningDate: new Date("2025-05-12")
    }
])


// ==========================================
// 1. ARRAY OPERATORS
// ==========================================


// $in
// Course Python ya Java ho
db.students.find({
    course: { $in: ["Python", "Java"] }
})


// $nin
// Python aur Java ko chhodkar baaki courses
db.students.find({
    course: { $nin: ["Python", "Java"] }
})


// $all
// Jinke skills mein Python aur MongoDB dono hain
db.students.find({
    skills: {
        $all: ["Python", "MongoDB"]
    }
})


// $size
// Jinke paas exactly 3 skills hain
db.students.find({
    skills: {
        $size: 3
    }
})


// $elemMatch
// Array ke kisi element ko condition ke according check karna
db.students.find({
    skills: {
        $elemMatch: {
            $eq: "MongoDB"
        }
    }
})


// ==========================================
// 2. ELEMENT OPERATORS
// ==========================================


// $exists
// Email field available hai ya nahi
db.students.find({
    email: {
        $exists: true
    }
})


// Email field nahi hai
db.students.find({
    email: {
        $exists: false
    }
})


// $type
// Marks integer type ka hai
db.students.find({
    marks: {
        $type: "int"
    }
})


// ==========================================
// 3. EVALUATION OPERATORS
// ==========================================


// $regex
// Name A se start hota hai
db.students.find({
    name: {
        $regex: "^A"
    }
})


// Name mein "patel" search
db.students.find({
    name: {
        $regex: "patel",
        $options: "i"
    }
})


// $mod
// Marks even hain
db.students.find({
    marks: {
        $mod: [2, 0]
    }
})


// ==========================================
// 4. STRING FUNCTIONS
// Aggregation mein use hote hain
// ==========================================


// $toUpper
db.students.aggregate([
    {
        $project: {
            name: 1,
            upperName: {
                $toUpper: "$name"
            }
        }
    }
])


// $toLower
db.students.aggregate([
    {
        $project: {
            name: 1,
            lowerName: {
                $toLower: "$name"
            }
        }
    }
])


// $concat
db.students.aggregate([
    {
        $project: {
            name: 1,
            studentInfo: {
                $concat: [
                    "$name",
                    " - ",
                    "$course"
                ]
            }
        }
    }
])


// $strLenCP
db.students.aggregate([
    {
        $project: {
            name: 1,
            nameLength: {
                $strLenCP: "$name"
            }
        }
    }
])


// $split
db.students.aggregate([
    {
        $project: {
            name: 1,
            words: {
                $split: ["$name", " "]
            }
        }
    }
])


// $replaceOne
db.students.aggregate([
    {
        $project: {
            name: 1,
            newName: {
                $replaceOne: {
                    input: "$name",
                    find: "Patel",
                    replacement: "P."
                }
            }
        }
    }
])


// $trim
db.students.aggregate([
    {
        $project: {
            name: {
                $trim: {
                    input: "$name"
                }
            }
        }
    }
])


// ==========================================
// 5. ARITHMETIC FUNCTIONS
// ==========================================


// $add
db.students.aggregate([
    {
        $project: {
            name: 1,
            total: {
                $add: [
                    "$marks",
                    5
                ]
            }
        }
    }
])


// $subtract
db.students.aggregate([
    {
        $project: {
            name: 1,
            remainingFees: {
                $subtract: [
                    "$fees",
                    5000
                ]
            }
        }
    }
])


// $multiply
db.students.aggregate([
    {
        $project: {
            name: 1,
            doubleMarks: {
                $multiply: [
                    "$marks",
                    2
                ]
            }
        }
    }
])


// $divide
db.students.aggregate([
    {
        $project: {
            name: 1,
            halfMarks: {
                $divide: [
                    "$marks",
                    2
                ]
            }
        }
    }
])


// $mod
db.students.aggregate([
    {
        $project: {
            name: 1,
            remainder: {
                $mod: [
                    "$marks",
                    10
                ]
            }
        }
    }
])


// ==========================================
// 6. CONDITIONAL OPERATORS
// ==========================================


// $cond
// Marks >= 40 → Pass
// Otherwise → Fail

db.students.aggregate([
    {
        $project: {
            name: 1,
            marks: 1,
            result: {
                $cond: [
                    {
                        $gte: ["$marks", 40]
                    },
                    "Pass",
                    "Fail"
                ]
            }
        }
    }
])


// $ifNull
// Email nahi hai to "Not Available"

db.students.aggregate([
    {
        $project: {
            name: 1,
            email: {
                $ifNull: [
                    "$email",
                    "Not Available"
                ]
            }
        }
    }
])


// ==========================================
// 7. DATE FUNCTIONS
// ==========================================


// $year
db.students.aggregate([
    {
        $project: {
            name: 1,
            year: {
                $year: "$joiningDate"
            }
        }
    }
])


// $month
db.students.aggregate([
    {
        $project: {
            name: 1,
            month: {
                $month: "$joiningDate"
            }
        }
    }
])


// $dayOfMonth
db.students.aggregate([
    {
        $project: {
            name: 1,
            day: {
                $dayOfMonth: "$joiningDate"
            }
        }
    }
])


// ==========================================
// 8. AGGREGATION
// ==========================================


// $match
// Python students
db.students.aggregate([
    {
        $match: {
            course: "Python"
        }
    }
])


// $project
db.students.aggregate([
    {
        $project: {
            name: 1,
            course: 1,
            marks: 1
        }
    }
])


// $sort
// Highest marks first
db.students.aggregate([
    {
        $sort: {
            marks: -1
        }
    }
])


// $limit
// Top 3 students
db.students.aggregate([
    {
        $sort: {
            marks: -1
        }
    },
    {
        $limit: 3
    }
])


// $skip
db.students.aggregate([
    {
        $sort: {
            marks: -1
        }
    },
    {
        $skip: 2
    }
])


// ==========================================
// 9. $GROUP
// ==========================================


// Course-wise students count

db.students.aggregate([
    {
        $group: {
            _id: "$course",
            totalStudents: {
                $sum: 1
            }
        }
    }
])


// Course-wise average marks

db.students.aggregate([
    {
        $group: {
            _id: "$course",
            averageMarks: {
                $avg: "$marks"
            }
        }
    }
])


// Highest marks

db.students.aggregate([
    {
        $group: {
            _id: null,
            highestMarks: {
                $max: "$marks"
            }
        }
    }
])


// Lowest marks

db.students.aggregate([
    {
        $group: {
            _id: null,
            lowestMarks: {
                $min: "$marks"
            }
        }
    }
])


// Total fees

db.students.aggregate([
    {
        $group: {
            _id: null,
            totalFees: {
                $sum: "$fees"
            }
        }
    }
])


// ==========================================
// 10. $UNWIND
// Array ko separate documents/rows mein
// convert karna
// ==========================================

db.students.aggregate([
    {
        $unwind: "$skills"
    }
])


// ==========================================
// 11. $COUNT
// ==========================================

db.students.aggregate([
    {
        $count: "totalStudents"
    }
])


// ==========================================
// 12. COMBINED ADVANCED QUERY
// ==========================================

// Python students
// marks >= 50
// highest marks first
// name + marks + result show

db.students.aggregate([
    {
        $match: {
            course: "Python",
            marks: {
                $gte: 50
            }
        }
    },

    {
        $project: {
            name: 1,
            marks: 1,
            result: {
                $cond: [
                    {
                        $gte: ["$marks", 40]
                    },
                    "Pass",
                    "Fail"
                ]
            }
        }
    },

    {
        $sort: {
            marks: -1
        }
    }
])