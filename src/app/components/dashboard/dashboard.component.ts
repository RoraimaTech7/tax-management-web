import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccountStatementService } from '../../services/account-statement.service';
import { AuthService } from '../../services/auth.service';

// Material
import { MatCardModule } from '@angular/material/card';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatCardModule, MatTableModule, 
    MatButtonModule, MatInputModule, MatIconModule, MatDividerModule, MatProgressBarModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  private api = inject(AccountStatementService);
  private auth = inject(AuthService);
  
  // Control del buscador
  searchControl = new FormControl('', [
    Validators.required, 
    Validators.pattern('^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$')
  ]);
  
  dataSource = new MatTableDataSource<any>([]);
  loading = false;
  hasData = false;
  
  // IMPORTANTE: Estos nombres deben coincidir con los campos de tu SettlementDTO en Java
  cols = ['fiscalYear', 'baseAmount', 'status'];

  onSearch() {
    if (this.searchControl.invalid) return;

    const uuid = this.searchControl.value!;
    this.loading = true;
    this.hasData = false;

    this.api.getSettlementHistory(uuid).subscribe({
      next: (history) => {
        this.dataSource.data = history;
        this.hasData = true;
        this.loading = false;
      },
      error: (err) => {
        console.error("Error al traer historial:", err);
        alert("No se encontró historial para este contribuyente.");
        this.loading = false;
      }
    });
  }

  download() {
    this.api.downloadPdf(this.searchControl.value!).subscribe(blob => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Historial_Fiscal.pdf`;
      link.click();
    });
  }

  logout() {
    this.auth.logout();
  }
}