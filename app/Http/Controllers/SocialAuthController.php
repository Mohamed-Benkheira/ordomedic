<?php
namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;

class SocialAuthController extends Controller
{
    public function redirect($provider)
    {
        return Socialite::driver($provider)->redirect();
    }

    public function callback($provider)
    {
        $socialUser = Socialite::driver($provider)->user();

        $user = User::firstOrCreate(
            ['email' => $socialUser->getEmail()],
            [
                'name' => $socialUser->getName() ?? $socialUser->getNickname(),
                'user_name' => Str::slug($socialUser->getNickname() ?? $socialUser->getName()) . rand(100, 999),
                'password' => bcrypt(Str::random(24)),
                'email_verified_at' => now(),
                'role' => 'client',
            ]
        );

        Auth::login($user, true);

        return redirect()->intended('/');
    }
}
