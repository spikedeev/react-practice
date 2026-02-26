import { formatNumber } from "../../shared/helpers/formatNumber";


const CountryCard = (props) => {

  const{flag, name, population, region, capital} = props;
return (
    <>
                <div className="rounded-md drop-shadow-(--shadow-soft) w-full max-w-[264px] bg-(--color-secondary)">
                <img className="w-full max-w-[267px] h-auto" src={flag} alt={name} />
                <div className="pt-6 pb-12 pl-6">
                <h2 className="mb-4 text-font-3 text-(--color-text)">{name}</h2>
                    <div className="flex flex-col gap-2"> 
                    <p className="text-(--color-text) text-sm leading-4 tracking-normal">
                            <span className="font-bold">Population</span>: {formatNumber(population)}
                        </p>
                        <p className="text-(--color-text) text-sm leading-4 tracking-normal">
                        <span className="font-bold">Region</span>: {region}
                        </p>
                        {capital && <p className="text-(--color-text) text-sm leading-4 tracking-normal"> 
                        <span className="font-bold">Capital</span>: {capital}
                        </p>}
                    </div>
                </div>
            </div>
    </>
)
}

export default CountryCard;