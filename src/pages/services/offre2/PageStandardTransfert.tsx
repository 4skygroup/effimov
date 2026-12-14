import HeroStandardTransfert from "../../../components/hero/HeroStandardTransfert.tsx";
import SectionStandardTransfert from "../../../components/section/SectionStandardTransfert.tsx";
import SectionStandardTransfertInv from "../../../components/section/SectionStandardTransfertInv.tsx";
import {steps} from "../../../data/pages/offre2/DataStandardTransfert.tsx";
import AvantagesOffre from "../../../components/AvantagesOffre.tsx";
import {avantagesDroite, avantagesGauche} from "../../../data/pages/offre2/DataStandardTransfert.tsx";
import Cta from "../../../components/Cta.tsx";
import InterventionTimelineStandardTransfert from "../../../components/time/InterventionTimelineStandardTransfert.tsx";

export default function PageStandardTransfert (){

    return (
        <>
            <HeroStandardTransfert />

            <SectionStandardTransfert
                title="L’offre Standard"
                text="Depuis 1860, les Déménagements Delacquis vous accompagnent dans tous vos déménagements. Que vous soyez professionnel ou particulier, notre équipe se déplace pour vous en France et à l’international, ainsi que sur les collectivités d’Outre-mer.
                    Nous nous chargeons de l’emballage, de la manutention et du stockage de tous vos objets et meubles, même les plus fragiles. Comme vous l’auriez compris, avec les Déménagements Delacquis, votre déménagement se déroule sans stress, et en toute sérénité."
                image="/img-tempo.jpg"
                imageAlt="img"
            />

            <SectionStandardTransfertInv
                title="L’offre Standard"
                text="Depuis 1860, les Déménagements Delacquis vous accompagnent dans tous vos déménagements. Que vous soyez professionnel ou particulier, notre équipe se déplace pour vous en France et à l’international, ainsi que sur les collectivités d’Outre-mer.
                    Nous nous chargeons de l’emballage, de la manutention et du stockage de tous vos objets et meubles, même les plus fragiles. Comme vous l’auriez compris, avec les Déménagements Delacquis, votre déménagement se déroule sans stress, et en toute sérénité."
                image="/img-tempo.jpg"
                imageAlt="img"
            />

            <InterventionTimelineStandardTransfert steps={steps} />

            <AvantagesOffre
                title="Les avantages de l’offre standard"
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