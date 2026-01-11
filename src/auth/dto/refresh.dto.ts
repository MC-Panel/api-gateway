import { IsUUID, IsString } from 'class-validator';

export class RefreshDto {
  /**
   * Identificador de la sesión activa
   */
  @IsUUID()
  sessionId: string;

  /**
   * Refresh token en claro (el hash está en DB)
   */
  @IsString()
  refreshToken: string;
}
