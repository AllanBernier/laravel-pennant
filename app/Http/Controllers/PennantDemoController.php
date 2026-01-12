<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Laravel\Pennant\Feature;

class PennantDemoController extends Controller
{
    private function getDemoUser()
    {
        return Auth::user() ?? \App\Models\User::firstOrCreate(
            ['email' => 'demo@example.com'],
            ['name' => 'Utilisateur Démo', 'password' => bcrypt('password')]
        );
    }

    public function index()
    {
        $user = $this->getDemoUser();

        return Inertia::render('pennant-demo', [
            'features' => [
                'nouveau-design' => Feature::for($user)->active('nouveau-design'),
                'fonctionnalite-beta' => Feature::for($user)->active('fonctionnalite-beta'),
                'mode-sombre' => Feature::for($user)->active('mode-sombre'),
                'bouton-premium' => Feature::for($user)->active('bouton-premium'),
            ],
        ]);
    }

    public function toggleFeature(Request $request)
    {
        $request->validate([
            'feature' => 'required|string|in:nouveau-design,fonctionnalite-beta,mode-sombre,bouton-premium',
        ]);

        $user = $this->getDemoUser();
        $feature = $request->input('feature');
        $isActive = Feature::for($user)->active($feature);

        $isActive
            ? Feature::for($user)->deactivate($feature)
            : Feature::for($user)->activate($feature);

        return redirect()->back()->with('success', "Feature flag '{$feature}' " . ($isActive ? 'désactivé' : 'activé') . '.');
    }
}
