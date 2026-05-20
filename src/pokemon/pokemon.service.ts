import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { Model } from 'mongoose';
import { Pokemon } from './entities/pokemon.entity';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class PokemonService {
  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>,
  ) {}

  async create(createPokemonDto: CreatePokemonDto) {
    createPokemonDto.name = createPokemonDto.name.toLocaleLowerCase();

    try {
      const pokemon = await this.pokemonModel.create(createPokemonDto);
      return pokemon;
    } catch (error: any) {
      this.handleExceptions(error);
    }
  }

  async createMany(pokemons: CreatePokemonDto[]) {
    return this.pokemonModel.insertMany(pokemons);
  }

  async removeAll() {
    return this.pokemonModel.deleteMany({}).exec();
  }

  async findAll() {
    return this.pokemonModel.find().sort({ no: 1 }).exec();
  }

  async findOne(id: number) {
    return this.pokemonModel.findOne({ no: id }).exec();
  }

  async update(id: number, updatePokemonDto: UpdatePokemonDto) {
    return this.pokemonModel
      .findOneAndUpdate({ no: id }, updatePokemonDto, { new: true })
      .exec();
  }

  async remove(id: number) {
    return this.pokemonModel.findOneAndDelete({ no: id }).exec();
  }

  private handleExceptions(error: any): never {
    if (error.code === 11000) {
      throw new BadRequestException(`Pokemon existe en la db ${JSON.stringify(error.keyValue)}`);
    }

    console.error(error);
    throw new InternalServerErrorException('No se puede crear el pokemon - revisar el servidor');
  }
}
