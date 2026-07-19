import Image from 'next/image';

export default function PaymentMethods({ compact = false, lang = 'fr' }: { compact?: boolean, lang?: string }) {
  const loc = {
    fr: {
      secure: "Paiement local sécurisé",
      noCredit: "Pas besoin de carte de crédit",
      activation: "Activation en moins de 5 minutes après confirmation du paiement"
    },
    de: {
      secure: "Sichere lokale Zahlung",
      noCredit: "Keine Kreditkarte erforderlich",
      activation: "Aktivierung in weniger als 5 Minuten nach Zahlungsbestätigung"
    },
    it: {
      secure: "Pagamento locale sicuro",
      noCredit: "Nessuna carta di credito necessaria",
      activation: "Attivazione in meno di 5 minuti dopo la conferma del pagamento"
    },
    en: {
      secure: "Secure local payment",
      noCredit: "No credit card needed",
      activation: "Activation in less than 5 minutes after payment confirmation"
    }
  };
  const t = loc[lang as keyof typeof loc] || loc.fr;

  const methods = [
    { name: 'Revolut', icon: '/images/revolut.jpg' },
    { name: 'Neon', icon: '/images/neon-switzerland-ag-logo-xl.png' },
    { name: 'Yuh', icon: '/images/yuh.png' },
    { name: 'Zak', icon: '/images/zak.png' },
    { name: 'Virement Bancaire', icon: '/images/bank-transfer.jpg' }
  ];

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        {methods.map((method) => (
          <div 
            key={method.name} 
            className="relative w-5 h-5 md:w-6 md:h-6 rounded-full overflow-hidden hover:scale-105 transition-transform bg-white" 
            title={method.name}
          >
            <Image src={method.icon} alt={method.name} fill className="object-cover" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <section className="py-12 md:py-16 bg-white border-y border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 text-center flex flex-col gap-0.5">
          <h2 className="text-lg font-bold text-gray-900 leading-tight">
            {t.secure}
          </h2>
          <p className="text-sm font-medium text-gray-600">
            {t.noCredit}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
          {methods.map((method) => (
            <div
              key={method.name}
              className="relative w-6 h-6 md:w-8 md:h-8 rounded-full overflow-hidden hover:scale-105 transition-transform cursor-default bg-white"
              title={method.name}
            >
              <Image src={method.icon} alt={method.name} fill className="object-cover" />
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm font-medium text-gray-500">
          {t.activation}
        </p>
      </div>
    </section>
  );
}
