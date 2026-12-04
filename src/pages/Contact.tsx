import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, ExternalLink } from "lucide-react";
import { trainingHours } from "@/data/training-hours";

const Contact = () => {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative py-8 md:py-7 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-4 uppercase">Contactez-nous</h1>
          <div className="w-20 h-1 bg-primary-foreground mx-auto mb-6"></div>
          <p className="text-xl max-w-2xl mx-auto">
            Retrouvez notre adresse et nos horaires d'entraînement
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black text-foreground mb-2 uppercase text-center">Nos Coordonnées</h2>
            <div className="w-16 h-1 bg-primary mx-auto mb-8"></div>
            
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Adresse</h3>
                    <p className="text-muted-foreground">
                      Complexe Sportif Régine Cavagnoud<br />
                      57700 Hayange
                    </p>
                  </div>
                </div>
              </Card>


              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Horaires d'entraînement</h3>
                    <div className="text-sm text-muted-foreground space-y-1">
                      {trainingHours.map(({ day, start, end }) => (
                        <p key={day}><span className="font-medium">{day} :</span> {start} - {end}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              {/* Interactive map */}
              <Card className="overflow-hidden md:col-span-2">
                <iframe
                  title="Carte du Complexe Sportif Régine Cavagnoud à Hayange"
                  src="https://www.google.com/maps?q=Complexe%20Sportif%20R%C3%A9gine%20Cavagnoud%2C%2057700%20Hayange&output=embed"
                  className="block h-80 w-full border-0 bg-muted"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="border-t p-4">
                  <Button asChild variant="outline" className="w-full sm:w-auto">
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Complexe%20Sportif%20R%C3%A9gine%20Cavagnoud%2C%2057700%20Hayange"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Ouvrir dans Google Maps
                    </a>
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-8 text-center">Questions Fréquentes</h2>
            
            <div className="space-y-4">
              <Card className="p-6">
                <h3 className="font-semibold text-lg mb-2">Comment s'inscrire au club ?</h3>
                <p className="text-muted-foreground">
                  Venez directement au gymnase pendant les horaires d'entraînement : un membre du bureau
                  vous accueillera et vous fournira toutes les informations nécessaires pour rejoindre le club.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold text-lg mb-2">Quel est le tarif de la licence ?</h3>
                <p className="text-muted-foreground">
                  Le tarif est de 75 € pour une saison complète. Contactez-nous au gymnase pour
                  toute question concernant l'inscription.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold text-lg mb-2">Faut-il avoir son propre matériel ?</h3>
                <p className="text-muted-foreground">
                  Pour débuter, le club peut prêter des raquettes. Pour une pratique régulière, nous 
                  recommandons l'achat d'une raquette personnelle (nous pouvons vous conseiller).
                </p>
              </Card>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
