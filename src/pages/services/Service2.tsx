import HeroService2 from "../../components/hero/HeroService2.tsx";
import AnalyseDemenagement from "../../components/AnalyseDemenagement.tsx";
import Offers from "../../components/Offers.tsx";
import Cta from "../../components/Cta.tsx";

export default function Service2 (){

    return (
        <>
            <HeroService2 />
            <AnalyseDemenagement
                titre="Notre analyse pour un déménagement particulier"
                texte="Nos valeurs façonnent notre identité et notre relation clients : elles s'alignent sur nos services qui consistent à donner à chaque individu et chaque organisation les moyens de réaliser/préparer/organiser un bon déménagement/ réussi."
                etapes={[
                    {
                        numero: 1,
                        titre: "Devis",
                        description:
                        "Depuis 1860, les Déménagements Delacquis vous accompagnent dans tous vos déménagements.Depuis 1860, les Déménagements Delacquis vous accompagnent dans tous vos ",
                        image: "", // image fournie -> affichée
                    },
                    {
                        numero: 2,
                        titre: "Contrat d'assurance",
                        description:
                        "Depuis 1860, les Déménagements Delacquis vous accompagnent dans tous vos déménagements.Depuis 1860, les Déménagements Delacquis vous accompagnent dans tous vos ",
                        image: "", // image fournie -> affichée
                    },
                ]}
            />

            <Offers
                offers={[
                    { title: "Confort plus", link: "/transert-entreprise/offres/confort-plus", image: "/images/confort-plus.jpg" },
                    { title: "Confort", link: "/transert-entreprise/offres/confort", image: "/images/confort-plus.jpg" },
                    { title: "Standard", link: "/transert-entreprise/offres/standard", image: "/images/confort-plus.jpg" },
                    { title: "Eco", link: "/transert-entreprise/offres/eco", image: "/images/confort-plus.jpg" },
                ]}
            />

            <Cta
                title="Titre du CTA"
                description="Depuis 1860, les Déménagements Delacquis vous accompagnent dans tous vos déménagements. Que vous soyez professionnel ou particulier, notre équipe se déplace pour vous en France et à l’international, ainsi que sur les collectivités d’Outre-mer."
                primaryButton={{label: "En savoir plus sur les offres" , href: "/services"}}
                secondaryButton={{label: "Contatez-nous" , href: "/contact"}}
            />
        </>
    )
}