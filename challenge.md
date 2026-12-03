# Pokémon Team Analyzer API

## Objetivo

Desenvolver uma API REST capaz de analisar equipes Pokémon e fornecer insights estratégicos com base em tipos, fraquezas, resistências e cobertura ofensiva.

## Requisitos

### Analisar Time

Receber uma equipe contendo até 6 Pokémon e gerar uma análise completa.

Exemplo:

```json
{
	"teamName": "Dragon Destroyers",
	"pokemons": [
		"garchomp",
		"charizard",
		"gyarados",
		"lucario",
		"gengar",
		"venusaur"
	]
}
```

### Resultado da Análise

A API deve informar:

- Distribuição de tipos
- Tipos repetidos
- Principais fraquezas do time
- Principais resistências
- Cobertura ofensiva
- Score geral (0 a 100)

Exemplo:

```json
{
	"score": 82,
	"weaknesses": ["ice", "electric"],
	"strengths": ["grass", "fighting"],
	"duplicateTypes": ["flying"]
}
```

### Histórico

Toda análise realizada deve ser armazenada para consulta futura.

### Ranking

Disponibilizar um ranking dos times mais bem avaliados.

## Tecnologias

- Node.js
- Fastify
- PostgreSQL
- Prisma
- PokéAPI

## Diferencial (Bônus)

Implementar uma funcionalidade que sugira Pokémon para melhorar a composição do time com base nas fraquezas identificadas.

Exemplo:

```json
{
	"recommendations": ["magnezone", "rotom-wash", "togekiss"]
}
```
