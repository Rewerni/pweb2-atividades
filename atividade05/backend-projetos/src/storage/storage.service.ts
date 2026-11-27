import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'crypto';

const TIPOS: Record<string, { extensao: string; assinatura: (b: Buffer) => boolean }> = {
  'image/png': { extensao: '.png', assinatura: b => b.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex')) },
  'image/jpeg': { extensao: '.jpg', assinatura: b => b.length >= 3 && b.subarray(0, 3).equals(Buffer.from('ffd8ff', 'hex')) },
  'image/webp': { extensao: '.webp', assinatura: b => b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP' },
  'image/gif': { extensao: '.gif', assinatura: b => ['GIF87a', 'GIF89a'].includes(b.toString('ascii', 0, 6)) },
  'application/pdf': { extensao: '.pdf', assinatura: b => b.toString('ascii', 0, 5) === '%PDF-' },
};

@Injectable()
export class StorageService {
  async enviar(arquivo: Express.Multer.File): Promise<string> {
    const tipo = TIPOS[arquivo.mimetype];
    if (!tipo || !arquivo.buffer || arquivo.size === 0 || arquivo.size > 5 * 1024 * 1024 || !tipo.assinatura(arquivo.buffer)) {
      throw new BadRequestException('Arquivo inválido. Envie PNG, JPEG, WEBP, GIF ou PDF de até 5 MB.');
    }

    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_KEY;
    if (!url || !key) throw new InternalServerErrorException('Supabase não configurado no backend.');
    const bucket = process.env.SUPABASE_BUCKET || 'anexos';
    const caminho = `tarefas/${randomUUID()}${tipo.extensao}`;
    try {
      const cliente = createClient(url, key, { auth: { persistSession: false } });
      const storage = cliente.storage.from(bucket);
      const { error } = await storage.upload(caminho, arquivo.buffer, { contentType: arquivo.mimetype });
      if (error) throw new Error('Falha ao enviar arquivo ao bucket.');
      return storage.getPublicUrl(caminho).data.publicUrl;
    } catch {
      throw new InternalServerErrorException('Não foi possível enviar o anexo ao Supabase.');
    }
  }
}
