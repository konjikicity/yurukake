<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\GuestService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class RegisterController extends Controller
{
    public function __invoke(Request $request, GuestService $guests): JsonResponse
    {
        abort_unless(config('auth.registration_enabled'), 403, '新規登録は現在利用できません。');

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create($validated);
        $token = $user->createToken('auth')->plainTextToken;
        $guests->discard($request->user('sanctum'));

        return response()->json([
            'token' => $token,
            'user' => $user,
        ], 201);
    }
}
