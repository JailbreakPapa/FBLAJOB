import ConnectDB from '@/DB/connectDB';
import Joi from 'joi';
import AppliedJob from '@/models/ApplyJob';
import formidable from 'formidable';
import fs from 'fs';
import path from 'path'
import crypto from 'crypto';
import validateToken from '@/middleware/tokenValidation';
import { sendJobApplicationEmail } from './applyEmail';
const nodemailer = require('nodemailer');
const express = require('express');
const router = express.Router();

const schema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    about: Joi.string().required(),
    job: Joi.string().required(),
    user: Joi.string().required(),
});

export const config = {
    api: {
        bodyParser: false,
    },
};


export default async (req, res) => {
    await ConnectDB();
    const { method } = req;
    switch (method) {
        case 'POST':
            await validateToken(req, res, async () => {
                await applyToJob(req, res);
            });
            break;
        default:
            res.status(400).json({ success: false, message: 'Invalid Request' });
    }
}


// Nodemailer configuration
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

const applyToJob =  async (req, res) => {
    await ConnectDB();


    try {
        const form = new formidable.IncomingForm();
        form.parse(req, async (err, fields, files) => {
            if (err) {
                console.error('Error', err)
                throw err
            }

            const oldPath = files.cv.filepath;
            const originalFileName  = files.cv.originalFilename
            


            const fileExtension = path.extname(originalFileName);
            const randomString = crypto.randomBytes(6).toString('hex');
            const fileName = `${originalFileName.replace(fileExtension, '')}_${randomString}${fileExtension}`;


            const newPath = path.join(process.cwd(), 'public', 'uploads', fileName);


            // Read the file
            fs.readFile(oldPath, function (err, data) {
                if (err) throw err;
                fs.writeFile(newPath, data, function (err) {
                    if (err) throw err;
                });
                fs.unlink(oldPath, function (err) {
                    if (err) throw err;
                });
            });




            const jobApplication = {
                name: fields.name,
                email: fields.email,
                about: fields.about,
                job: fields.job,
                user: fields.user,
                cv: fileName,
            };

            const {name , email , about , job , user} = jobApplication;

            const auser = jobApplication.user;
            const { error } = schema.validate({name , email , about , job , user});
            if (error) return res.status(401).json({ success: false, message: error.details[0].message.replace(/['"]+/g, '') });
             {/* Creator email will have to be fixed due to end-resolve issues....*/}
            (async () => {
                try {
                  const result = await sendJobApplicationEmail(
                    {
                        applicantName: jobApplication.name,
                      applicationMessage: "I'm excited to apply...",
                      jobTitle: jobApplication.job,
                      jobCompany: "Your Company",
                      jobCreatorEmail: "mike.amanfo12@gmail.com",
                      applicantEmail: jobApplication.email,
                    },
                    {
                      host: 'smtp.mailgun.org',
                      port: 587,
                      auth: {
                        user: 'bears@sandbox66a28f34ac534753b07b26a57847c522.mailgun.org',
                        pass: 'd39895803136385ffecf58d267447d28-d8df908e-d6cad48e'
                      }
                    }
                  );
              
                  console.log('Email sent:', result);
                } catch (error) {
                  console.error('Error sending email:', error.message);
                }
              })();
            const newJobApplication = AppliedJob.create(jobApplication);
            return res.status(200).json({ success: true, message: 'Job application submitted successfully !' });


        })
    } catch (error) {

        console.log('error in apply job (server) => ', error);
        return res.status(500).json({ success: false, message: 'Something Went Wrong, Possibly, we failed to email the author, but the job was posted.' });
    }







}

