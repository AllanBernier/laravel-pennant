import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

interface Features {
    'nouveau-design': boolean;
    'fonctionnalite-beta': boolean;
    'mode-sombre': boolean;
    'bouton-premium': boolean;
}

interface Props {
    features: Features;
}

export default function PennantDemo({ features }: Props) {
    const { flash } = usePage<{ flash?: { success?: string } }>().props;
    const [isSubmitting, setIsSubmitting] = useState<string | null>(null);

    const toggleFeature = (featureName: keyof Features) => {
        setIsSubmitting(featureName);
        router.post(
            '/toggle-feature',
            { feature: featureName },
            {
                preserveScroll: true,
                onFinish: () => setIsSubmitting(null),
            }
        );
    };

    const featureLabels: Record<keyof Features, string> = {
        'nouveau-design': 'Nouveau Design',
        'fonctionnalite-beta': 'Fonctionnalité Beta',
        'mode-sombre': 'Mode Sombre',
        'bouton-premium': 'Bouton Premium',
    };

    return (
        <>
            <Head title="Démonstration Laravel Pennant" />
            <div
                className={`min-h-screen transition-colors duration-300 ${
                    features['mode-sombre']
                        ? 'bg-[#1a1a1a] text-[#e0e0e0]'
                        : 'bg-[#f5f5f5] text-[#333]'
                }`}
            >
                <div className="container mx-auto max-w-6xl px-4 py-8">
                    <h1
                        className={`mb-8 text-4xl font-bold transition-colors duration-300 ${
                            features['nouveau-design']
                                ? 'text-[#3498db]'
                                : features['mode-sombre']
                                  ? 'text-white'
                                  : 'text-[#2c3e50]'
                        }`}
                    >
                        🚩 Démonstration Laravel Pennant
                    </h1>

                    {flash?.success && (
                        <div
                            className={`mb-4 rounded-lg border p-4 ${
                                features['mode-sombre']
                                    ? 'border-[#2d5a2f] bg-[#1e4620] text-[#a3d9a3]'
                                    : 'border-[#c3e6cb] bg-[#d4edda] text-[#155724]'
                            }`}
                        >
                            {flash.success}
                        </div>
                    )}

                    <div
                        className={`mb-8 rounded-lg p-6 shadow-md transition-all duration-300 ${
                            features['mode-sombre']
                                ? 'bg-[#2d2d2d] shadow-black/30'
                                : 'bg-white'
                        } ${
                            features['nouveau-design']
                                ? 'border-l-4 border-[#3498db]'
                                : ''
                        }`}
                    >
                        <h2 className="mb-4 text-2xl font-semibold">
                            Contrôles des Feature Flags
                        </h2>
                        <div className="space-y-4">
                            {(Object.keys(features) as Array<keyof Features>).map(
                                (featureName) => {
                                    const isActive = features[featureName];
                                    const isDisabled = isSubmitting === featureName;

                                    return (
                                        <div
                                            key={featureName}
                                            className={`flex items-center justify-between rounded-lg p-4 transition-all duration-300 ${
                                                features['mode-sombre']
                                                    ? 'bg-[#3a3a3a]'
                                                    : 'bg-[#f8f9fa]'
                                            }`}
                                        >
                                            <div className="flex-1">
                                                <div className="font-bold">
                                                    {featureLabels[featureName]}
                                                </div>
                                                <div className="text-sm opacity-70">
                                                    Statut:{' '}
                                                    <strong>
                                                        {isActive ? 'Activé' : 'Désactivé'}
                                                    </strong>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => toggleFeature(featureName)}
                                                disabled={isDisabled}
                                                className={`rounded-lg px-6 py-2 text-sm font-semibold uppercase transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${
                                                    isActive
                                                        ? 'bg-[#27ae60] text-white hover:bg-[#229954]'
                                                        : 'bg-[#e74c3c] text-white hover:bg-[#c0392b]'
                                                }`}
                                            >
                                                {isDisabled
                                                    ? '...'
                                                    : isActive
                                                      ? 'Désactiver'
                                                      : 'Activer'}
                                            </button>
                                        </div>
                                    );
                                }
                            )}
                        </div>
                    </div>

                    <div
                        className={`mb-8 rounded-lg p-6 shadow-md transition-all duration-300 ${
                            features['mode-sombre']
                                ? 'bg-[#2d2d2d] shadow-black/30'
                                : 'bg-white'
                        } ${
                            features['nouveau-design']
                                ? 'border-l-4 border-[#3498db]'
                                : ''
                        }`}
                    >
                        <h2 className="mb-4 text-2xl font-semibold">
                            Zone de Démonstration
                        </h2>
                        <div
                            className={`flex min-h-[200px] flex-col items-center justify-center gap-4 rounded-lg p-8 transition-all duration-300 ${
                                features['mode-sombre']
                                    ? 'bg-[#1e1e1e]'
                                    : 'bg-[#ecf0f1]'
                            }`}
                        >
                            <div className="text-center text-xl">
                                {features['mode-sombre'] ? (
                                    <>🌙 Mode sombre activé - L&apos;interface est maintenant en thème sombre</>
                                ) : (
                                    <>☀️ Mode clair - L&apos;interface est en thème clair</>
                                )}
                            </div>

                            {features['fonctionnalite-beta'] && (
                                <div className="mt-4 animate-[slideIn_0.5s_ease-out] rounded-lg bg-gradient-to-br from-[#667eea] to-[#764ba2] p-6 text-white">
                                    <h3 className="mb-2 text-xl font-bold">✨ Fonctionnalité Beta Active !</h3>
                                    <p>
                                        Cette section n&apos;apparaît que lorsque le feature flag
                                        &quot;fonctionnalite-beta&quot; est activé.
                                    </p>
                                </div>
                            )}

                            {features['bouton-premium'] && (
                                <button className="mt-4 animate-[slideIn_0.5s_ease-out] rounded-lg bg-gradient-to-br from-[#f093fb] to-[#f5576c] px-8 py-4 text-lg font-bold text-white shadow-[0_4px_15px_rgba(245,87,108,0.4)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_6px_20px_rgba(245,87,108,0.6)]">
                                    💎 Bouton Premium
                                </button>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}
