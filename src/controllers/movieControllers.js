const MovieModel = require('../model/movie.model');

module.exports = {
    async index(req, res) {
        try {
            const movies = await MovieModel.find();
            return res.json(movies);
        } catch (err) {
            return res.status(400).json({ error: "@movies/index", message: err.message });
        }
    },

    async store(req, res) {
        try {
            const { title, description, year, genres, image, video } = req.body;

            const newMovie = await MovieModel.create({
                title,
                description,
                year,
                genres,
                image,
                video
            });

            return res.status(201).json(newMovie);
        } catch (err) {
            return res.status(400).json({ 
                error: "@movies/store", 
                message: "Preencha todos os campos obrigatórios." 
            });
        }
    },

    async getById(req, res) {
        try {
            const { id } = req.params;
            const movie = await MovieModel.findById(id);

            if (!movie) {
                return res.status(404).json({ error: "Filme não encontrado" });
            }

            return res.json(movie);
        } catch (err) {
            return res.status(400).json({ error: "@movies/getById", message: "ID inválido" });
        }
    },

    async update(req, res) {
        try {
            const { id } = req.params;
            const data = req.body;

            const updatedMovie = await MovieModel.findByIdAndUpdate(id, data, { new: true });

            if (!updatedMovie) {
                return res.status(404).json({ error: "Filme não encontrado para atualização" });
            }

            return res.json(updatedMovie);
        } catch (err) {
            return res.status(400).json({ error: "@movies/update", message: err.message });
        }
    },

    async delete(req, res) {
        try {
            const { id } = req.params;
            const deletedMovie = await MovieModel.findByIdAndDelete(id);

            if (!deletedMovie) {
                return res.status(404).json({ error: "Filme não encontrado para exclusão." });
            }

            return res.status(204).send();
        } catch (err) {
            return res.status(400).json({ error: "@movies/delete", message: "Erro ao excluir" });
        }
    }
};