import React, { useState } from 'react';
import './ProjectPlannerModal.css';

const API_CONFIG = {
  baseURL: 'https://api.openai.com/v1',
  endpoints: {
    generatePlan: '/chat/completions'
  },
  apiKey: import.meta.env.VITE_OPENAI_API_KEY
};


const ProjectPlannerModal = ({ onClose, onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [formData, setFormData] = useState({
    // Step 1: Project Info
    projectTitle: '',
    projectDescription: '',
    deadline: '',
    priority: '',
    category: '',
    
    // Step 2: Team Information
    teamSize: 1,
    teamMembers: [{ name: '', role: '', experience: '' }],
    
    // Step 3: Milestones & Objectives
    projectGoals: '',
    keyDeliverables: '',
    
    // Step 4: Optional Preferences
    techStack: '',
    constraints: ''
  });

  const categories = [
    'Software Development',
    'Marketing Campaign',
    'Research Project',
    'Design Project',
    'Business Strategy',
    'Product Launch',
    'Data Analysis',
    'Content Creation',
    'Other'
  ];

  // OpenAI API Service Function
  const generateProjectPlan = async (projectData) => {
    try {
      // Create a detailed prompt for OpenAI
      const prompt = `
Create a comprehensive project plan based on the following information:

**PROJECT DETAILS:**
- Title: ${projectData.project.title}
- Description: ${projectData.project.description}
- Deadline: ${projectData.project.deadline}
- Priority: ${projectData.project.priority}
- Category: ${projectData.project.category}

**TEAM INFORMATION:**
- Team Size: ${projectData.team.size}
- Team Members: ${projectData.team.members.map(m => `${m.name} (${m.role}${m.experience ? ` - ${m.experience} level` : ''})`).join(', ')}

**PROJECT OBJECTIVES:**
- Goals: ${projectData.objectives.goals}
- Key Deliverables: ${projectData.objectives.deliverables || 'To be defined'}

**PREFERENCES & CONSTRAINTS:**
- Tech Stack: ${projectData.preferences.techStack || 'Not specified'}
- Constraints: ${projectData.preferences.constraints || 'None specified'}

Please provide a detailed project plan that includes:
1. **Timeline & Milestones** - Break down the project into phases with specific dates
2. **Task Breakdown** - Detailed tasks assigned to team members based on their roles
3. **Resource Requirements** - What resources, tools, or budget items are needed
4. **Risk Assessment** - Potential risks and mitigation strategies
5. **Success Metrics** - How to measure project success
6. **Communication Plan** - How the team should stay coordinated

Format the response as a well-structured project plan that can be immediately actionable.
      `;

      const response = await fetch(`${API_CONFIG.baseURL}${API_CONFIG.endpoints.generatePlan}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_CONFIG.apiKey}`,
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo', // Use 'gpt-4' for even better results (costs more)
          messages: [
            {
              role: 'system',
              content: 'You are an expert project manager and consultant who creates detailed, actionable project plans. Always provide specific, practical advice that teams can immediately implement.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: 3000,
          temperature: 0.7,
          presence_penalty: 0.1,
          frequency_penalty: 0.1
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`;
        throw new Error(errorMessage);
      }

      const result = await response.json();
      
      return {
        success: true,
        projectPlan: result.choices[0].message.content,
        usage: {
          promptTokens: result.usage?.prompt_tokens || 0,
          completionTokens: result.usage?.completion_tokens || 0,
          totalTokens: result.usage?.total_tokens || 0
        },
        model: result.model,
        timestamp: new Date().toISOString(),
        requestId: generateRequestId()
      };
    } catch (error) {
      // Enhanced error handling for common OpenAI API issues
      if (error.message.includes('insufficient_quota')) {
        throw new Error('OpenAI API quota exceeded. Please check your billing settings.');
      } else if (error.message.includes('invalid_api_key')) {
        throw new Error('Invalid OpenAI API key. Please check your API key configuration.');
      } else if (error.message.includes('rate_limit_exceeded')) {
        throw new Error('API rate limit exceeded. Please wait a moment and try again.');
      } else {
        throw new Error(`Failed to generate project plan: ${error.message}`);
      }
    }
  };

  // Helper function to generate request ID
  const generateRequestId = () => {
    return 'req_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  };

  // Format data for API submission
  const formatDataForAPI = (data) => {
    return {
      project: {
        title: data.projectTitle,
        description: data.projectDescription,
        deadline: data.deadline,
        priority: data.priority,
        category: data.category
      },
      team: {
        size: data.teamSize,
        members: data.teamMembers.filter(member => member.name && member.role)
      },
      objectives: {
        goals: data.projectGoals,
        deliverables: data.keyDeliverables
      },
      preferences: {
        techStack: data.techStack,
        constraints: data.constraints
      },
      metadata: {
        createdAt: new Date().toISOString(),
        version: '1.0'
      }
    };
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear any previous errors when user starts typing
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleTeamMemberChange = (index, field, value) => {
    const updatedMembers = [...formData.teamMembers];
    updatedMembers[index] = {
      ...updatedMembers[index],
      [field]: value
    };
    setFormData(prev => ({
      ...prev,
      teamMembers: updatedMembers
    }));
  };

  const handleTeamSizeChange = (size) => {
    const newSize = Math.max(1, Math.min(20, size));
    const currentMembers = [...formData.teamMembers];
    
    if (newSize > currentMembers.length) {
      // Add new empty members
      while (currentMembers.length < newSize) {
        currentMembers.push({ name: '', role: '', experience: '' });
      }
    } else if (newSize < currentMembers.length) {
      // Remove excess members
      currentMembers.splice(newSize);
    }
    
    setFormData(prev => ({
      ...prev,
      teamSize: newSize,
      teamMembers: currentMembers
    }));
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Format the data for API submission
      const apiData = formatDataForAPI(formData);
      
      // Call the API
      const result = await generateProjectPlan(apiData);
      
      // Handle successful response
      console.log('Project plan generated successfully:', result);
      
      // Call the original onSubmit callback with enhanced response data
      onSubmit({
        formData: formData,
        generatedPlan: result.projectPlan,
        apiResponse: result,
        success: true,
        usage: result.usage, // Token usage information
        timestamp: result.timestamp
      });
      
      // Close the modal
      onClose();
      
    } catch (error) {
      console.error('Error submitting project plan:', error);
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.projectTitle && formData.projectDescription && formData.deadline && formData.priority && formData.category;
      case 2:
        return formData.teamMembers.every(member => member.name && member.role);
      case 3:
        return formData.projectGoals;
      case 4:
        return true; // Optional step
      default:
        return false;
    }
  };

  const renderStep1 = () => (
    <div className="step-content">
      <h3>Project Information</h3>
      <div className="form-group">
        <label>Project Title *</label>
        <input
          type="text"
          value={formData.projectTitle}
          onChange={(e) => handleInputChange('projectTitle', e.target.value)}
          placeholder="Enter your project title"
        />
      </div>
      
      <div className="form-group">
        <label>Project Description / Goals *</label>
        <textarea
          value={formData.projectDescription}
          onChange={(e) => handleInputChange('projectDescription', e.target.value)}
          placeholder="Describe your project objectives and scope"
          rows="4"
        />
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label>Deadline *</label>
          <input
            type="date"
            value={formData.deadline}
            onChange={(e) => handleInputChange('deadline', e.target.value)}
          />
        </div>
        
        <div className="form-group">
          <label>Priority *</label>
          <select
            value={formData.priority}
            onChange={(e) => handleInputChange('priority', e.target.value)}
          >
            <option value="">Select Priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
      </div>
      
      <div className="form-group">
        <label>Category *</label>
        <select
          value={formData.category}
          onChange={(e) => handleInputChange('category', e.target.value)}
        >
          <option value="">Select Category</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="step-content">
      <h3>Team Information</h3>
      <div className="form-group">
        <label>Team Size *</label>
        <input
          type="number"
          min="1"
          max="20"
          value={formData.teamSize}
          onChange={(e) => handleTeamSizeChange(parseInt(e.target.value) || 1)}
        />
      </div>
      
      <div className="team-members">
        <h4>Team Members</h4>
        {formData.teamMembers.map((member, index) => (
          <div key={index} className="member-card">
            <h5>Member {index + 1}</h5>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  value={member.name}
                  onChange={(e) => handleTeamMemberChange(index, 'name', e.target.value)}
                  placeholder="Enter full name"
                />
              </div>
              
              <div className="form-group">
                <label>Role / Responsibility *</label>
                <input
                  type="text"
                  value={member.role}
                  onChange={(e) => handleTeamMemberChange(index, 'role', e.target.value)}
                  placeholder="e.g., Frontend Developer, Designer"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>Experience Level</label>
              <select
                value={member.experience}
                onChange={(e) => handleTeamMemberChange(index, 'experience', e.target.value)}
              >
                <option value="">Select Experience</option>
                <option value="Junior">Junior</option>
                <option value="Mid">Mid</option>
                <option value="Senior">Senior</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="step-content">
      <h3>Milestones & Objectives</h3>
      <div className="form-group">
        <label>Project Goals / Major Tasks *</label>
        <textarea
          value={formData.projectGoals}
          onChange={(e) => handleInputChange('projectGoals', e.target.value)}
          placeholder="List your project goals, major milestones, or key tasks (one per line)"
          rows="6"
        />
      </div>
      
      <div className="form-group">
        <label>Key Deliverables</label>
        <textarea
          value={formData.keyDeliverables}
          onChange={(e) => handleInputChange('keyDeliverables', e.target.value)}
          placeholder="Define the main deliverables or outputs expected from this project"
          rows="4"
        />
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="step-content">
      <h3>Optional Preferences</h3>
      <div className="form-group">
        <label>Preferred Tech Stack / Tools</label>
        <input
          type="text"
          value={formData.techStack}
          onChange={(e) => handleInputChange('techStack', e.target.value)}
          placeholder="e.g., React, Node.js, MongoDB, Figma, Slack"
        />
      </div>
      
      <div className="form-group">
        <label>Constraints or Notes</label>
        <textarea
          value={formData.constraints}
          onChange={(e) => handleInputChange('constraints', e.target.value)}
          placeholder="Any budget constraints, technical limitations, or special requirements"
          rows="4"
        />
      </div>
    </div>
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create Your Project Plan</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="progress-bar">
          {[1, 2, 3, 4].map(step => (
            <div
              key={step}
              className={`progress-step ${currentStep >= step ? 'active' : ''} ${currentStep > step ? 'completed' : ''}`}
            >
              <div className="step-number">{step}</div>
              <div className="step-label">
                {step === 1 && 'Project Info'}
                {step === 2 && 'Team'}
                {step === 3 && 'Milestones'}
                {step === 4 && 'Preferences'}
              </div>
            </div>
          ))}
        </div>
        
        <div className="modal-body">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
          
          {/* Error Display */}
          {submitError && (
            <div className="error-message" style={{
              backgroundColor: '#fee2e2',
              border: '1px solid #fecaca',
              borderRadius: '8px',
              padding: '12px',
              margin: '16px 0',
              color: '#dc2626'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <p style={{ margin: 0, fontSize: '14px' }}>
                  <strong>❌ Error:</strong> {submitError}
                </p>
                <button 
                  onClick={() => setSubmitError(null)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#dc2626',
                    cursor: 'pointer',
                    fontSize: '16px',
                    padding: '4px'
                  }}
                >
                  ✕
                </button>
              </div>
            </div>
          )}
        </div>
        
        <div className="modal-footer">
          <div className="button-group">
            {currentStep > 1 && (
              <button 
                className="btn-secondary" 
                onClick={prevStep}
                disabled={isSubmitting}
              >
                Previous
              </button>
            )}
            
            {currentStep < 4 ? (
              <button 
                className="btn-primary" 
                onClick={nextStep}
                disabled={!isStepValid() || isSubmitting}
              >
                Next
              </button>
            ) : (
              <button 
                className="btn-primary submit-btn" 
                onClick={handleSubmit}
                disabled={isSubmitting}
                style={{
                  opacity: isSubmitting ? 0.7 : 1,
                  cursor: isSubmitting ? 'not-allowed' : 'pointer'
                }}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner" style={{ 
                      display: 'inline-block', 
                      animation: 'spin 1s linear infinite',
                      marginRight: '8px'
                    }}>
                      ⏳
                    </span>
                    Generating Plan...
                  </>
                ) : (
                  'Submit & Generate Plan 🚀'
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectPlannerModal;