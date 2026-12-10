import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button, Typography, Chip } from "@material-tailwind/react";

const CourseDetails = ({ courses }) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const course = courses.find((c) => c.id === Number(id));

    if (!course) {
        return <Typography>Course not found</Typography>;
    }

    return (
        <div className="min-h-screen p-10 max-w-4xl mx-auto">
            <Button variant="text" color="red" onClick={() => navigate(-1)}>
                ← Back
            </Button>

            <img
                src={course.image}
                alt={course.title}
                className="w-25 h-50 object-cover rounded-lg my-6"
            />

            <Chip value={course.tag} color="green" className="mb-4" />

            <Typography variant="h3" className="mb-4">
                {course.title}
            </Typography>

            <Typography className="mb-2 text-gray-700">
                Instructor: <strong>{course.author}</strong>
            </Typography>

            <Typography className="mb-6 text-xl font-bold">
                ${course.price}
            </Typography>

            <Typography color="gray">
                This is a detailed description of the course. You can add lessons,
                syllabus, duration, reviews, etc. here.
            </Typography>
        </div>
    );
};

export default CourseDetails;