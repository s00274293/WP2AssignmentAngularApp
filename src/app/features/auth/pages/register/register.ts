import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';

import { AuthCustomService } from '../../../../core/auth/auth-custom.service';
import { RegisterUserDto } from '../../../../core/models/user';

const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).+$/;

@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule,
  ],
  templateUrl: './register.html',
  styleUrl: './register.css',
})

export class Register {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthCustomService);
  private readonly snackBar = inject(MatSnackBar);
  readonly showPassword = signal(false);

  readonly saving = signal(false);
  readonly saveError = signal<string | null>(null);

  readonly registerForm = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.pattern(PASSWORD_PATTERN)],
  ],
  });

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const { email, username, password } = this.registerForm.getRawValue();
    const user: RegisterUserDto = { name: username, email, password };

    this.saving.set(true);
    this.saveError.set(null);
    this.registerForm.disable();

    this.authService.addUser(user).subscribe({
      next: () => {
        this.snackBar.open('Registration successful.', 'Close', {
          duration: 5000,
        });
        this.registerForm.reset();
        this.registerForm.enable();
        this.saving.set(false);
      },
      error: (err: Error) => {
        this.saveError.set(err.message);
        this.registerForm.enable();
        this.saving.set(false);
      },
    });
  }
}