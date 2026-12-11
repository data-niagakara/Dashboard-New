<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;

class CreateAdminUser extends Command
{
    protected $signature = 'app:create-admin';

    protected $description = 'Create the private dashboard administrator account';

    public function handle(): int
    {
        $name = trim((string) $this->ask('Nama admin'));
        $email = mb_strtolower(trim((string) $this->ask('Email admin')));

        if ($name === '' || ! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->error('Nama dan alamat email yang valid wajib diisi.');

            return self::FAILURE;
        }

        if (User::query()->where('email', $email)->exists()) {
            $this->error('Email tersebut sudah memiliki akun.');

            return self::FAILURE;
        }

        $password = (string) $this->secret('Kata sandi admin (minimal 12 karakter)');

        if (mb_strlen($password) < 12) {
            $this->error('Kata sandi harus memiliki minimal 12 karakter.');

            return self::FAILURE;
        }

        User::query()->create([
            'name' => $name,
            'email' => $email,
            'password' => $password,
        ]);

        $this->info('Akun admin berhasil dibuat.');

        return self::SUCCESS;
    }
}
