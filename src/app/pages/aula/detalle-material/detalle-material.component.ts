import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'app-detalle-material',
  imports: [RouterLink, RouterLinkActive, AsyncPipe],
  templateUrl: './detalle-material.component.html',
  styleUrl: './detalle-material.component.css'
})
export class DetalleMaterialComponent {
  private route = inject(ActivatedRoute);

  // paramMap (observable) se actualiza aunque Angular reutilice el componente
  readonly id$ = this.route.paramMap.pipe(map(params => params.get('id')));
  readonly origen$ = this.route.queryParamMap.pipe(
    map(params => params.get('origen') ?? 'sin especificar')
  );
}
