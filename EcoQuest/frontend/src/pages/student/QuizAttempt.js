import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Form, Button, ProgressBar } from 'react-bootstrap';
import { toast } from 'react-toastify';
import DashboardLayout from '../../components/common/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getQuizById, submitQuiz } from '../../api/quizApi';
import { studentSidebarItems } from './studentSidebarItems';

const QuizAttempt = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    getQuizById(id).then((res) => setQuiz(res.data.data)).finally(() => setLoading(false));
  }, [id]);

  const handleSelect = (questionId, option) => {
    setAnswers({ ...answers, [questionId]: option });
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await submitQuiz(id, answers);
      toast.success('Quiz submitted!');
      navigate('/student/quizzes/result', { state: res.data.data });
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <DashboardLayout sidebarItems={studentSidebarItems}><LoadingSpinner /></DashboardLayout>;
  if (!quiz) return null;

  const question = quiz.questions[current];
  const progress = ((current + 1) / quiz.questions.length) * 100;

  return (
    <DashboardLayout sidebarItems={studentSidebarItems}>
      <h4>{quiz.title}</h4>
      <ProgressBar now={progress} className="progress-eco mb-4" label={`${current + 1}/${quiz.questions.length}`} />
      <Card className="card-eco p-4">
        <h5 className="mb-3">Q{current + 1}. {question.questionText}</h5>
        <Form>
          {['A', 'B', 'C', 'D'].map((opt) => (
            <Form.Check
              key={opt}
              type="radio"
              id={`opt-${opt}`}
              name={`question-${question.id}`}
              label={question[`option${opt}`]}
              checked={answers[question.id] === opt}
              onChange={() => handleSelect(question.id, opt)}
              className="mb-2 p-2 border rounded"
            />
          ))}
        </Form>
        <div className="d-flex justify-content-between mt-4">
          <Button variant="outline-secondary" disabled={current === 0} onClick={() => setCurrent(current - 1)}>
            Previous
          </Button>
          {current < quiz.questions.length - 1 ? (
            <Button className="btn-eco" onClick={() => setCurrent(current + 1)}>Next</Button>
          ) : (
            <Button className="btn-eco" onClick={handleSubmit} disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Quiz'}
            </Button>
          )}
        </div>
      </Card>
    </DashboardLayout>
  );
};

export default QuizAttempt;
