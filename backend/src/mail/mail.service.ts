import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST, // e.g. smtp.gmail.com or mailtrap
    port: Number(process.env.SMTP_PORT), // 587
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  async sendVarificationEmail(to: string, link: string) {
    const html = `
      <h2>Verify your email</h2>
      <p>Click the link below to verify your email:</p>
      <a href="${link}">${link}</a>
      <p>This link expires in 30 minutes.</p>`;
    await this.transporter.sendMail({
      from: '"My-shop" <no-reply@myshop.com>',
      to,
      subject: 'Verify your email',
      html,
    });
  }

  async sendPasswordResetEmail(to: string, link: string) {
    const html = `
      <h2>Reset your password</h2>
      <p>Click the link below to reset your password:</p>
      <a href="${link}">${link}</a>
      <p>This link expires in 30 minutes.</p>`;

    await this.transporter.sendMail({
      from: '"My-shop" <no-reply@myshop.com>',
      to,
      subject: 'Reset your password',
      html,
    });
  }
}
