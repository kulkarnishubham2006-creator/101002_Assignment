const db = require("./db");
const users = require("./users");
const courses = require("./courses");
const modules = require("./modules");

async function main() {
    try {
        const userId = await users.createUser(
            "Shubham",
            "shubham4@example.com",
            "demo123",
            "9876543210",
            "Student",
            "User"
        );

        console.log("User inserted:", userId);

        console.log("All Users:");
        console.table(await users.getAllUsers());





        const courseId = await courses.createCourse(
            "Full Stack Development",
            "HTML, CSS, JS and Node.js",
            "2027-01-01",
            "2027-03-01",
            120
        );

        console.log("Course inserted:", courseId);

        console.log("All Courses:");
        console.table(await courses.getAllCourses());



        const moduleId = await modules.createModule(
            courseId,
            "JavaScript",
            "JavaScript Fundamentals",
            30
        );

        console.log("Module inserted:", moduleId);

        console.log("All Modules:");
        console.table(await modules.getAllModules());

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await db.end();
    }
}

main();