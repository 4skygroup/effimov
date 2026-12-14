import HeroEcoTransfert from "../../../components/hero/HeroEcoTransfert.tsx";
import SectionEcoTransfert from "../../../components/section/SectionEcoTransfert.tsx";
import SectionEcoTransfertInv from "../../../components/section/SectionEcoTransfertInv.tsx";
import {avantagesDroite, avantagesGauche, steps} from "../../../data/pages/offre2/DataStandardTransfert.tsx";
import AvantagesOffre from "../../../components/AvantagesOffre.tsx";
import InterventionTimelineEcoTransfert from "../../../components/time/InterventionTimelineEcoTransfert.tsx";

export default function PageEcoTransfert (){

    return (
        <>
            <HeroEcoTransfert />

            <SectionecoTransfert
                title="L’offre Eco"
                text="Depuis 1860, les Déménagements Delacquis vous accompagnent dans tous vos déménagements. Que vous soyez professionnel ou particulier, notre équipe se déplace pour vous en France et à l’international, ainsi que sur les collectivités d’Outre-mer.
                    Nous nous chargeons de l’emballage, de la manutention et du stockage de tous vos objets et meubles, même les plus fragiles. Comme vous l’auriez compris, avec les Déménagements Delacquis, votre déménagement se déroule sans stress, et en toute sérénité."
                image="/img-tempo.jpg"
                imageAlt="img"
            />

            <SectionEcoTransfertInv
                title="L’offre Eco"
                text="Depuis 1860, les Déménagements Delacquis vous accompagnent dans tous vos déménagements. Que vous soyez professionnel ou particulier, notre équipe se déplace pour vous en France et à l’international, ainsi que sur les collectivités d’Outre-mer.
                    Nous nous chargeons de l’emballage, de la manutention et du stockage de tous vos objets et meubles, même les plus fragiles. Comme vous l’auriez compris, avec les Déménagements Delacquis, votre déménagement se déroule sans stress, et en toute sérénité."
                image="/img-tempo.jpg"
                imageAlt="img"
            />


            <InterventionTimelineEcoTransfert steps={steps} />

            <AvantagesOffre
                title="Les avantages de l’offre standard"
                leftItems={avantagesGauche}
                rightItems={avantagesDroite}
            />

        </>
    )
}