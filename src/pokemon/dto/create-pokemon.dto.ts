import { IsInt, IsString, IsPositive, Min, MinLength} from 'class-validator';
export class CreatePokemonDto {

    @IsInt()
    @IsPositive()
    @Min(1)//compruba si el numero dado es mayor o igual al numero que pasamos
    no: number;

    @IsString({ message: "El nombre debe ser un string" })
    @MinLength(2)
    name: string;
}
