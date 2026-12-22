<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\GuestService;
use Illuminate\Http\JsonResponse;

class GuestController extends Controller
{
    public function __invoke(GuestService $guests): JsonResponse
    {
        $user = $guests->start();
        $token = $user->createToken('guest', ['*'], $user->guest_expires_at)->plainTextToken;

        return response()->json([
            'token' => $token,
            'user' => $user,
        ], 201);
    }
}
