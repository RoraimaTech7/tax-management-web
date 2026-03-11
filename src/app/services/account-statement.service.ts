import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AccountStatementService {
  private http = inject(HttpClient);
  // URL base de tu API de Spring Boot
  private apiUrl = 'http://localhost:8080/api/settlements';

  /**
   * Obtiene el historial completo de liquidaciones de un contribuyente
   */
  getSettlementHistory(taxpayerId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/taxpayer/${taxpayerId}/history`);
  }

  /**
   * Servicio para descargar el PDF (JasperReports)
   */
  downloadPdf(taxpayerId: string): Observable<Blob> {
    return this.http.get(`http://localhost:8080/api/account-statement/${taxpayerId}/download`, { responseType: 'blob' });
  }
}