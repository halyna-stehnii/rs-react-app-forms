import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { removeSubmission, clearSubmissions } from '../../store/formSlice';
import './SubmissionTiles.css';

function SubmissionTiles() {
  const submissions = useAppSelector((state) => state.forms.submissions);
  const dispatch = useAppDispatch();

  const handleRemove = (id: string) => {
    dispatch(removeSubmission(id));
  };

  const handleClearAll = () => {
    if (
      submissions.length > 0 &&
      confirm('Are you sure you want to clear all submissions?')
    ) {
      dispatch(clearSubmissions());
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getFormTypeLabel = (formType: string) => {
    return formType === 'uncontrolled'
      ? 'Uncontrolled Form'
      : 'React Hook Form';
  };

  const getFormTypeClass = (formType: string) => {
    return formType === 'uncontrolled' ? 'uncontrolled' : 'hook-form';
  };

  if (submissions.length === 0) {
    return (
      <div className="submissions-section">
        <h2>Form Submissions</h2>
        <p className="no-submissions">
          No form submissions yet. Try submitting one of the forms above!
        </p>
      </div>
    );
  }

  return (
    <div className="submissions-section">
      <div className="submissions-header">
        <h2>Form Submissions ({submissions.length})</h2>
        <button onClick={handleClearAll} className="clear-button">
          Clear All
        </button>
      </div>

      <div className="tiles-container">
        {submissions.map((submission) => (
          <div
            key={submission.id}
            className={`submission-tile ${getFormTypeClass(submission.formType)}`}
          >
            <div className="tile-header">
              <span className="form-type-badge">
                {getFormTypeLabel(submission.formType)}
              </span>
              <button
                onClick={() => handleRemove(submission.id)}
                className="remove-button"
                aria-label="Remove submission"
              >
                ×
              </button>
            </div>

            <div className="tile-content">
              <div className="field-group">
                <strong>Name:</strong> {submission.name}
              </div>
              <div className="field-group">
                <strong>Age:</strong> {submission.age} years
              </div>
              <div className="field-group">
                <strong>Email:</strong> {submission.email}
              </div>
              <div className="field-group">
                <strong>Gender:</strong> {submission.gender.replace('-', ' ')}
              </div>
              <div className="field-group">
                <strong>Country:</strong> {submission.country}
              </div>
              <div className="field-group">
                <strong>Terms:</strong>{' '}
                {submission.acceptTerms ? '✅ Accepted' : '❌ Not accepted'}
              </div>
              {submission.picture && (
                <div className="field-group picture-group">
                  <strong>Picture:</strong>
                  <img
                    src={submission.picture}
                    alt="Profile"
                    className="profile-picture"
                  />
                </div>
              )}
            </div>

            <div className="tile-footer">
              <small>Submitted: {formatDate(submission.submittedAt)}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SubmissionTiles;
