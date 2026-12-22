<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\GuestService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class LoginController extends Controller
{
    public function login(Request $request, GuestService $guests): JsonResponse
    {
        $previous = $request->user('sanctum');

        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        if (!Auth::attempt($request->only('email', 'password'))) {
            throw ValidationException::withMessages([
                'email' => ['認証に失敗しました。'],
            ]);
        }

        $user = Auth::user();
        $token = $user->createToken('auth')->plainTextToken;

        if ($previous?->isNot($user)) {
            $guests->discard($previous);
        }

        return response()->json([
            'token' => $token,
            'user' => $user,
        ]);
    }

    public function logout(Request $request, GuestService $guests): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();
        $guests->discard($request->user());

        return response()->json(['message' => 'ログアウトしました']);
    }
}
