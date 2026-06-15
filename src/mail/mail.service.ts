import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { SendMailOptions } from './sendMailOptions';

@Injectable()
export class MailService {
  constructor(private readonly mailerService: MailerService) {}

  async sendMail({ to, subject, html }: SendMailOptions): Promise<void> {
    await this.mailerService.sendMail({
      from: `Ecommerce-Nest.JS <${process.env.EMAIL_USERNAME}>`,
      to,
      subject,
      html,
    });
  }
}
