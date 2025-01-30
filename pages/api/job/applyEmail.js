const Joi = require('joi');
const nodemailer = require('nodemailer');

// Application validation schema
const emailSchema = Joi.object({
    applicantName: Joi.string().required(),
    applicantEmail: Joi.string().email().required(),
    applicationMessage: Joi.string().required(),
    jobTitle: Joi.string().required(),
    jobCompany: Joi.string().required(),
    jobCreatorEmail: Joi.string().email().required(),
  });

export async function sendJobApplicationEmail(params, transporterConfig) {
    // Validate input parameters
    const { error } = emailSchema.validate(params);
    if (error) throw new Error(`Validation failed: ${error.details[0].message}`);
  
    // Create Nodemailer transporter using provided config
    const transporter = nodemailer.createTransport(transporterConfig);
  
    // Construct email message
    const mailOptions = {
      from: transporterConfig.auth.user,
      to: params.jobCreatorEmail,
      subject: `New Application for ${params.jobTitle} at ${params.jobCompany}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px;">
          <h2 style="color: #1a365d;">New Job Application Received</h2>
          
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px;">
            <h3 style="color: #2d3748;">${params.jobTitle}</h3>
            <p style="color: #4a5568;">${params.jobCompany}</p>
          </div>
  
          <div style="margin-top: 25px;">
            <h3 style="color: #2d3748;">Applicant Details</h3>
            <p><strong>Name:</strong> ${params.applicantName}</p>
            <p><strong>Email:</strong> <a href="mailto:${params.applicantEmail}">${params.applicantEmail}</a></p>
            <p><strong>Application Message:</strong></p>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 4px;">
              ${params.applicationMessage}
            </div>
          </div>
  
          <div style="margin-top: 30px; font-size: 0.9em; color: #718096;">
            <p>This application was submitted via BearEssentials - Mikael K. Aboagye & Rhett Davidson</p>
          </div>
        </div>
      `
    };
  
    // Send email using Nodemailer SDK
    try {
      const info = await transporter.sendMail(mailOptions);
      return {
        success: true,
        messageId: info.messageId,
        previewUrl: nodemailer.getTestMessageUrl(info)
      };
    } finally {
      // Close transporter connection
      transporter.close();
    }
  }
// Default email template
export function defaultEmailTemplate(application, job) {
    return `
        <h2>Bears Essentials - New Job Application Received</h2>
        <h3>${job.title} at ${job.company}</h3>
        
        <div style="margin: 20px 0; padding: 15px; border: 1px solid #eee;">
            <h4>Applicant Details:</h4>
            <p><strong>Name:</strong> ${application.name}</p>
            <p><strong>Email:</strong> ${application.email}</p>
            <p><strong>User ID:</strong> ${application.user}</p>
            
            <h4>Application Message:</h4>
            <p>${application.about}</p>
        </div>
        
        <div style="margin-top: 30px; color: #666;">
            <p>Job ID: ${application.job}</p>
            <p>Received at: ${new Date().toLocaleString()}</p>
        </div>
    `;
}

