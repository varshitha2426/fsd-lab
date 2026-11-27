// Program: Persistence using JSON file


import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 4000;

app.use(express.json());

// Create a reliable path relative to this JavaScript file
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, "data");
const filePath = path.join(dataDir, "faculty.json");

// Automatically create the folder and JSON file if missing
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]", "utf-8");
}

// Read faculty data
const readData = () => {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
};

// Save faculty data
const writeData = (data) => {
    fs.writeFileSync(
        filePath,
        JSON.stringify(data, null, 2),
        "utf-8"
    );
};

// POST - Create faculty
app.post("/api/v1/faculty", (req, res) => {
    const allFaculty = readData();

    const newFaculty = {
        ...req.body,
        id: allFaculty.length
            ? Math.max(...allFaculty.map(f => f.id)) + 1
            : 1
    };

    allFaculty.push(newFaculty);
    writeData(allFaculty);

    res.status(201).json({
        message: "Faculty created successfully",
        data: newFaculty
    });
});

// GET - Read all faculty; optional department filter
app.get("/api/v1/faculty", (req, res) => {
    let faculty = readData();
    const { dept } = req.query;

    if (dept) {
        faculty = faculty.filter(f => f.dept === dept);
    }

    res.status(200).json({
        message: "Faculty fetched successfully",
        data: faculty
    });
});

// GET - Read faculty by ID
app.get("/api/v1/faculty/:id", (req, res) => {
    const id = Number(req.params.id);
    const facultyMember = readData().find(f => f.id === id);

    if (!facultyMember) {
        return res.status(404).json({
            message: "Faculty not found"
        });
    }

    res.status(200).json({
        message: "Faculty details fetched successfully",
        data: facultyMember
    });
});

// PUT - Update faculty by ID
app.put("/api/v1/faculty/:id", (req, res) => {
    const id = Number(req.params.id);
    const allFaculty = readData();

    const index = allFaculty.findIndex(f => f.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Faculty not found"
        });
    }

    allFaculty[index] = {
        ...allFaculty[index],
        ...req.body,
        id: allFaculty[index].id
    };

    writeData(allFaculty);

    res.status(200).json({
        message: "Faculty updated successfully",
        data: allFaculty[index]
    });
});

// DELETE - Delete faculty by ID
app.delete("/api/v1/faculty/:id", (req, res) => {
    const id = Number(req.params.id);
    const allFaculty = readData();

    const index = allFaculty.findIndex(f => f.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Faculty not found"
        });
    }

    const deletedFaculty = allFaculty.splice(index, 1)[0];
    writeData(allFaculty);

    res.status(200).json({
        message: "Faculty deleted successfully",
        data: deletedFaculty
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
