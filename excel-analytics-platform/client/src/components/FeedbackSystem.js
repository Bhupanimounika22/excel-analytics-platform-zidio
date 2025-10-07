import React, { useState } from 'react';
import {
    FaBug,
    FaComments,
    FaHeart,
    FaLightbulb,
    FaPaperPlane,
    FaStar,
    FaThumbsUp,
    FaTimes
} from 'react-icons/fa';
import './FeedbackSystem.css';

const FeedbackSystem = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [feedbackType, setFeedbackType] = useState('general');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [formData, setFormData] = useState({
    message: '',
    category: 'general'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const feedbackTypes = [
    { id: 'general', label: 'General Feedback', icon: FaComments, color: '#2563eb' },
    { id: 'bug', label: 'Bug Report', icon: FaBug, color: '#dc2626' },
    { id: 'feature', label: 'Feature Request', icon: FaLightbulb, color: '#16a34a' },
    { id: 'compliment', label: 'Compliment', icon: FaHeart, color: '#ec4899' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setIsOpen(false);
        setFormData({
          message: '',
          category: 'general'
        });
        setRating(0);
        setFeedbackType('general');
      }, 3000);
    }, 1500);
  };

  const handleRatingClick = (value) => {
    setRating(value);
  };

  const toggleFeedback = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setIsSubmitted(false);
    }
  };

  return (
    <>
      {/* Feedback Button */}
      <div className={`feedback-button ${isOpen ? 'active' : ''}`} onClick={toggleFeedback}>
        <FaComments className="feedback-icon" />
        <span className="feedback-text">Feedback</span>
      </div>

      {/* Feedback Modal */}
      {isOpen && (
        <div className="feedback-overlay">
          <div className="feedback-modal">
            <div className="feedback-header">
              <h3 className="feedback-title">
                <FaComments className="title-icon" />
                We'd Love Your Feedback!
              </h3>
              <button className="close-button" onClick={toggleFeedback}>
                <FaTimes />
              </button>
            </div>

            {!isSubmitted ? (
              <div className="feedback-content">
                {/* Feedback Type Selection */}
                <div className="feedback-types">
                  <h4>What type of feedback do you have?</h4>
                  <div className="type-buttons">
                    {feedbackTypes.map(type => {
                      const IconComponent = type.icon;
                      return (
                        <button
                          key={type.id}
                          className={`type-button ${feedbackType === type.id ? 'active' : ''}`}
                          onClick={() => setFeedbackType(type.id)}
                          style={{ '--type-color': type.color }}
                        >
                          <IconComponent className="type-icon" />
                          <span>{type.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Rating Section */}
                <div className="rating-section">
                  <h4>How would you rate your experience?</h4>
                  <div className="star-rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar
                        key={star}
                        className={`star ${star <= (hoverRating || rating) ? 'active' : ''}`}
                        onClick={() => handleRatingClick(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                      />
                    ))}
                  </div>
                  <div className="rating-labels">
                    <span>Poor</span>
                    <span>Excellent</span>
                  </div>
                </div>

                {/* Simplified Feedback Form */}
                <form className="feedback-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="message">Your Feedback *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Please share your feedback..."
                      rows="4"
                      required
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="submit-button"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="loading-spinner"></div>
                    ) : (
                      <>
                        <FaPaperPlane className="submit-icon" />
                        Send Feedback
                      </>
                    )}
                  </button>
                </form>
              </div>
            ) : (
              <div className="feedback-success">
                <div className="success-icon">
                  <FaThumbsUp />
                </div>
                <h3>Thank You!</h3>
                <p>Your feedback has been submitted successfully. We appreciate your input!</p>
                <div className="success-animation">
                  <div className="checkmark">✓</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default FeedbackSystem;