/* import React from 'react';
import { Button, Form } from 'react-bootstrap';
import { AssessmentService } from '../../services/AssessmentService';

export const NewAssessment = () => {
  // create a form that utilizes the "onSubmit" function to send data to
  // packages/client/src/services/AssessmentService.js and then onto the packages/api/src/routes/assessment express API
const [name, setName] = useState('');

  const onSubmit = async (data) => {
    await AssessmentService.submit(data);
  };

  return <Form>
    <Button variant="primary" type="submit">Submit</Button>
  </Form>;
};
 */
import React, { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { AssessmentService } from '../../services/AssessmentService';

export const NewAssessment = () => {
  const [ name, setName ] = useState(``);

  const onSubmit = async (event) => {
    event.preventDefault();
    const data = {
      name,
    };

    await AssessmentService.submit(data);
  };

  return <Form onSubmit={onSubmit}>
    <Form.Group className="mb-3">
      <Form.Label>Assessment Name</Form.Label>
      <Form.Control
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
    </Form.Group>

    <Button variant="primary" type="submit">
      Submit
    </Button>
  </Form>;
};
