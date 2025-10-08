import { useState, useRef } from 'react';
import StarRating from './StarRating';
import { validateEmail, validateName, validateRating, validateFile, formatFileSize } from '../utils/validation';

const FeedbackForm = ({ onToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 0,
    message: '',
    file: null
  });

  const [validationErrors, setValidationErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  
  const fileInputRef = useRef(null);

  // Character limit for feedback message
  const MESSAGE_LIMIT = 500;

  // Validate form
  const validateForm = () => {
    const errors = {
      name: validateName(formData.name),
      email: validateEmail(formData.email),
      rating: validateRating(formData.rating),
      file: validateFile(formData.file)
    };

    setValidationErrors(errors);
    return !Object.values(errors).some(error => error !== '');
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear validation error when user starts typing
    if (validationErrors[name]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Handle rating change
  const handleRatingChange = (rating) => {
    setFormData(prev => ({
      ...prev,
      rating
    }));

    if (validationErrors.rating) {
      setValidationErrors(prev => ({
        ...prev,
        rating: ''
      }));
    }
  };

  // Handle file selection
  const handleFileSelect = (file) => {
    const error = validateFile(file);
    if (error) {
      setValidationErrors(prev => ({
        ...prev,
        file: error
      }));
      return;
    }

    setFormData(prev => ({
      ...prev,
      file
    }));

    setValidationErrors(prev => ({
      ...prev,
      file: ''
    }));
  };

  // File input change
  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  // Drag and drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  // Remove file
  const handleRemoveFile = () => {
    setFormData(prev => ({
      ...prev,
      file: null
    }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Simulate API call
  const submitFeedback = async () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate random success/error for demo
        const isSuccess = Math.random() > 0.2; // 80% success rate
        if (isSuccess) {
          resolve({ success: true, message: 'Feedback submitted successfully!' });
        } else {
          reject(new Error('Failed to submit feedback. Please try again.'));
        }
      }, 2000);
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      onToast('Please fix the errors before submitting', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await submitFeedback();
      onToast(result.message, 'success');
      setIsSubmitted(true);
    } catch (error) {
      onToast(error.message, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset form
  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      rating: 0,
      message: '',
      file: null
    });
    setValidationErrors({});
    setIsSubmitted(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Calculate message length
  const messageLength = formData.message.length;
  const isNearLimit = messageLength > MESSAGE_LIMIT * 0.8;
  const isOverLimit = messageLength > MESSAGE_LIMIT;

  // If form is submitted successfully, show success message
  if (isSubmitted) {
    return (
      <div className="success-message">
        <div className="success-icon">🎉</div>
        <h3>Thank You for Your Feedback!</h3>
        <p>We appreciate you taking the time to share your experience with us.</p>
        <button 
          onClick={handleReset}
          className="btn btn-secondary"
        >
          Submit Another Feedback
        </button>
      </div>
    );
  }

  return (
    <div className="feedback-form">
      <form onSubmit={handleSubmit}>
        {/* Name Field */}
        <div className="form-group">
          <label htmlFor="name" className="required">Your Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className={formData.name ? (validationErrors.name ? 'invalid' : 'valid') : ''}
            placeholder="Enter your full name"
          />
          <div className={`validation-message ${validationErrors.name ? 'validation-error' : 'validation-success'}`}>
            {validationErrors.name || (formData.name && !validationErrors.name ? '✓ Valid name' : '')}
          </div>
        </div>

        {/* Email Field */}
        <div className="form-group">
          <label htmlFor="email" className="required">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className={formData.email ? (validationErrors.email ? 'invalid' : 'valid') : ''}
            placeholder="your.email@example.com"
          />
          <div className={`validation-message ${validationErrors.email ? 'validation-error' : 'validation-success'}`}>
            {validationErrors.email || (formData.email && !validationErrors.email ? '✓ Valid email' : '')}
          </div>
        </div>

        {/* Star Rating */}
        <StarRating
          rating={formData.rating}
          onRatingChange={handleRatingChange}
          disabled={isSubmitting}
        />
        <div className={`validation-message ${validationErrors.rating ? 'validation-error' : 'validation-success'}`}>
          {validationErrors.rating || (formData.rating > 0 ? '✓ Rating selected' : '')}
        </div>

        {/* Feedback Message */}
        <div className="form-group">
          <label htmlFor="message">Your Feedback</label>
          <div className="textarea-container">
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              rows="5"
              placeholder="Tell us about your experience... (optional)"
              maxLength={MESSAGE_LIMIT}
            />
            <div className={`char-counter ${isOverLimit ? 'over-limit' : isNearLimit ? 'near-limit' : ''}`}>
              {messageLength}/{MESSAGE_LIMIT}
            </div>
          </div>
        </div>

        {/* File Upload */}
        <div className="form-group">
          <label>Upload Screenshot (Optional)</label>
          <div
            className={`file-upload ${isDragging ? 'dragover' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="upload-icon">📁</div>
            <div className="upload-text">
              {formData.file ? 'Click to change file' : 'Click to upload or drag and drop'}
            </div>
            <div className="upload-hint">PNG, JPG, GIF up to 2MB</div>
            
            <input
              ref={fileInputRef}
              type="file"
              className="file-input"
              onChange={handleFileInputChange}
              accept="image/*"
            />
          </div>

          {/* File Preview */}
          {formData.file && (
            <div className="file-preview">
              <div className="file-info">
                <div className="file-icon">📷</div>
                <div className="file-details">
                  <div className="file-name">{formData.file.name}</div>
                  <div className="file-size">{formatFileSize(formData.file.size)}</div>
                </div>
                <button
                  type="button"
                  className="remove-file"
                  onClick={handleRemoveFile}
                  disabled={isSubmitting}
                >
                  ×
                </button>
              </div>
            </div>
          )}

          <div className={`validation-message ${validationErrors.file ? 'validation-error' : 'validation-success'}`}>
            {validationErrors.file || (formData.file && !validationErrors.file ? '✓ Valid file' : '')}
          </div>
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleReset}
            disabled={isSubmitting}
          >
            Clear Form
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting || formData.rating === 0 || !formData.name || !formData.email}
          >
            {isSubmitting ? (
              <>
                Submitting... <span className="loading-spinner"></span>
              </>
            ) : (
              'Submit Feedback'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FeedbackForm;