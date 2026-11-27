import { Injectable, Logger } from '@nestjs/common';
import { Resend } from 'resend';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  async tarefaCriada(para: string, titulo: string): Promise<void> {
    const key = process.env.RESEND_API_KEY;
    if (!key) {
      this.logger.warn('RESEND_API_KEY ausente: e-mail não enviado.');
      return;
    }
    const seguro = titulo.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] || c);
    try {
      const { data, error } = await new Resend(key).emails.send({
        from: process.env.MAIL_FROM || 'Tarefas <onboarding@resend.dev>',
        to: para,
        subject: 'Nova tarefa criada',
        html: `<p>Sua tarefa <b>${seguro}</b> foi criada.</p>`,
      });
      if (error) this.logger.warn(`Resend recusou o envio do e-mail (${error.name}).`);
      else if (data?.id) this.logger.log('Resend aceitou o envio do e-mail.');
    } catch {
      this.logger.warn('Falha ao enviar e-mail pelo Resend.');
    }
  }
}
