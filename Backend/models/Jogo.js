const mongoose = require('mongoose');

const jogoSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: [true, 'O nome do jogo é obrigatório'],
      trim: true
    },
    descricao: {
      type: String,
      required: [true, 'A descrição é obrigatória'],
      trim: true
    },
    categoria: {
      type: String,
      required: [true, 'A categoria é obrigatória'],
      trim: true
    },
    idadeMinima: {
      type: Number,
      required: [true, 'A idade mínima é obrigatória'],
      min: [6, 'A idade mínima deve ser pelo menos 6'],
      max: [100, 'A idade mínima deve ser no máximo 100']
    },
    idadeMaxima: {
      type: Number,
      required: [true, 'A idade máxima é obrigatória'],
      min: [6, 'A idade máxima deve ser pelo menos 6'],
      max: [100, 'A idade máxima deve ser no máximo 100']
    },
    dificuldade: {
      type: String,
      required: [true, 'A dificuldade é obrigatória'],
      enum: {
        values: ['Fácil', 'Médio', 'Difícil'],
        message: 'Dificuldade inválida'
      }
    },
    imagem: {
      type: String,
      default: '',
      trim: true
    },
    link: {
      type: String,
      required: [true, 'O link do jogo é obrigatório'],
      trim: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Jogo', jogoSchema);
