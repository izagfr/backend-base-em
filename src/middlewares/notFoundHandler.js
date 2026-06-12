module.exports = function(req,res){


    res.status(404).json({

        success:false,

        message:"Rota não encontrada"

    });


};