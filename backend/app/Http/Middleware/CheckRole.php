<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    /**
     * Membatasi akses berdasarkan role user yang login.
     * Contoh pemakaian di route: ->middleware('role:admin')
     */
    public function handle(Request $request, Closure $next, string $role): Response
    {
        if (!$request->user() || $request->user()->role !== $role) {
            return response()->json([
                'message' => "Akses ditolak. Fitur ini hanya untuk role: {$role}.",
            ], 403);
        }

        return $next($request);
    }
}
