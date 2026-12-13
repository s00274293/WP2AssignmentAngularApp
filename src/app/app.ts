import { Component, signal, inject} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LaunchList } from './features/launches/pages/launch-list/launch-list';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { AuthCustomService } from './core/auth/auth-custom.service';

@Component({
  selector: 'app-root',
  imports: [RouterLink, MatButtonModule, RouterOutlet, LaunchList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('WP2AssignmentAngularApp');

  protected auth = inject(AuthCustomService);

}
