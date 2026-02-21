import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  ListGroup,
  ListGroupItem,
} from "react-bootstrap";

function App() {
  // Load from localStorage properly
  const [tasks, setTask] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [newTask, setNewTask] = useState("");

  // Save to localStorage only when tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add Task
  const addTask = () => {
    if (newTask.trim() === "") return;

    setTask([...tasks, { text: newTask, completed: false }]);
    setNewTask(""); // clear input correctly
  };

  // Toggle Complete
  const toggleTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTask(updatedTasks);
  };

  // Delete Task
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTask(updatedTasks);
  };

  return (
    <Container>
      <Row className="justify-content-md-center">
        <Col md="6">
          <h1 className="text-center mt-4">Todo List By Guvi</h1>

          <Form
            onSubmit={(e) => {
              e.preventDefault();
              addTask();
            }}
          >
            <Form.Group controlId="formNewTask">
              <Form.Control
                type="text"
                placeholder="Enter a new Task"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
              />
            </Form.Group>

            <Button
              variant="success"
              type="submit"
              className="w-100 mt-3"
            >
              Add Task
            </Button>
          </Form>

          <ListGroup className="mt-4">
            {tasks.map((task, index) => (
              <ListGroupItem
                key={index}
                className="d-flex justify-content-between align-items-center"
              >
                <span
                  style={{
                    textDecoration: task.completed
                      ? "line-through"
                      : "none",
                  }}
                >
                  {task.text}
                </span>

                <div>
                  <Button
                    variant={
                      task.completed ? "secondary" : "success"
                    }
                    size="sm"
                    onClick={() => toggleTask(index)}
                    className="me-2"
                  >
                    {task.completed ? "Undo" : "Complete"}
                  </Button>

                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deleteTask(index)}
                  >
                    Delete
                  </Button>
                </div>
              </ListGroupItem>
            ))}
          </ListGroup>
        </Col>
      </Row>
    </Container>
  );
}

export default App;