import HeroConfortTransfert from "../../../components/hero/HeroConfortTransfert.tsx";
import SectionConfortTransfert from "../../../components/section/SectionConfortTransfert.tsx";
import SectionConfortTransfertInv from "../../../components/section/SectionConfortTransfertInv.tsx";
import InterventionTimelineConfortPlusTransfert
    from "../../../components/time/InterventionTimelineConfortPlusTransfert.tsx";
import {steps} from "../../../data/pages/offre2/DataConfortTransfert.tsx";
import AvantagesOffre from "../../../components/AvantagesOffre.tsx";
import {avantagesDroite, avantagesGauche} from "../../../data/pages/offre2/DataConfortPlusTransfert.tsx";
import Cta from "../../../components/Cta.tsx";

export default function PageConfortTransfert (){

    return (
        <>
            <HeroConfortTransfert />

            <SectionConfortTransfert
                title="L’offre confort"
                text="Depuis 1860, les Déménagements Delacquis vous accompagnent dans tous vos déménagements. Que vous soyez professionnel ou particulier, notre équipe se déplace pour vous en France et à l’international, ainsi que sur les collectivités d’Outre-mer.
                    Nous nous chargeons de l’emballage, de la manutention et du stockage de tous vos objets et meubles, même les plus fragiles. Comme vous l’auriez compris, avec les Déménagements Delacquis, votre déménagement se déroule sans stress, et en toute sérénité."
                image="/img-tempo.jpg"
                imageAlt="img"
            />

            <SectionConfortTransfertInv
                title="L’offre confort"
                text="Depuis 1860, les Déménagements Delacquis vous accompagnent dans tous vos déménagements. Que vous soyez professionnel ou particulier, notre équipe se déplace pour vous en France et à l’international, ainsi que sur les collectivités d’Outre-mer.
                    Nous nous chargeons de l’emballage, de la manutention et du stockage de tous vos objets et meubles, même les plus fragiles. Comme vous l’auriez compris, avec les Déménagements Delacquis, votre déménagement se déroule sans stress, et en toute sérénité."
                image="/img-tempo.jpg"
                imageAlt="img"
            />

            <InterventionTimelineConfortPlusTransfert steps={steps} />

            <AvantagesOffre
                title="Les avantages de l’offre confort"
                leftItems={avantagesGauche}
                rightItems={avantagesDroite}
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