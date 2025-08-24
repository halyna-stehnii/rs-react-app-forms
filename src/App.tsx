import { useState } from 'react';
import { useAppDispatch } from './store/hooks';
import { addFormSubmission } from './store/formSlice';
import type { FormSubmissionData } from './types';
import './App.css';
import Modal from './components/Modal/Modal';
import UncontrolledForm from './components/Forms/UncontrolledForm';
import HookForm from './components/Forms/HookForm';
import SubmissionTiles from './components/SubmissionTiles/SubmissionTiles';

function App() {
  const [isUncontrolledModalOpen, setIsUncontrolledModalOpen] = useState(false);
  const [isHookFormModalOpen, setIsHookFormModalOpen] = useState(false);
  const dispatch = useAppDispatch();

  const handleUncontrolledFormSubmit = (data: FormSubmissionData) => {
    dispatch(
      addFormSubmission({
        name: data.name,
        age: data.age,
        email: data.email,
        gender: data.gender,
        country: data.country,
        acceptTerms: data.acceptTerms,
        picture: data.picture,
        formType: 'uncontrolled',
      })
    );

    setIsUncontrolledModalOpen(false);
  };

  const handleHookFormSubmit = (data: FormSubmissionData) => {
    dispatch(
      addFormSubmission({
        name: data.name,
        age: data.age,
        email: data.email,
        gender: data.gender,
        country: data.country,
        acceptTerms: data.acceptTerms,
        picture: data.picture,
        formType: 'hook-form',
      })
    );

    setIsHookFormModalOpen(false);
  };

  return (
    <div className="container">
      <h1>React Forms with Modals</h1>

      <div className="button-container">
        <button
          onClick={() => setIsUncontrolledModalOpen(true)}
          className="modal-button"
        >
          Open Uncontrolled Form
        </button>

        <button
          onClick={() => setIsHookFormModalOpen(true)}
          className="modal-button"
        >
          Open React Hook Form
        </button>
      </div>

      {/* Uncontrolled Form Modal */}
      <Modal
        isOpen={isUncontrolledModalOpen}
        onClose={() => setIsUncontrolledModalOpen(false)}
      >
        <UncontrolledForm onSubmit={handleUncontrolledFormSubmit} />
      </Modal>

      {/* Hook Form Modal */}
      <Modal
        isOpen={isHookFormModalOpen}
        onClose={() => setIsHookFormModalOpen(false)}
      >
        <HookForm onSubmit={handleHookFormSubmit} />
      </Modal>

      {/* Display form submissions */}
      <SubmissionTiles />
    </div>
  );
}

export default App;
