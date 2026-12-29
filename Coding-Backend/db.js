const mongoose = require('mongoose')

mongoose.connect('mongodb://localhost:27017/codddeee', {
    useNewUrlParser: true,
  useUnifiedTopology: true,
});

const CodingProblemSchema= new mongoose.Schema(
    {
        title : String,
        description : String,
        inputFormat : String,
        outputFormat : String,
        sampleInput : String,
        sampleOutput : String,
        testCases : [{input : String,expectedOutput : String}],
    }
);

const SubmissionSchema = new mongoose.Schema( {
    username : String,
    problemId: mongoose.Schema.Types.ObjectId,
    code : String,
    language : String,
    verdict : String,
    createdAt : {type : Date,default : Date.now},
});

const CodingProblem = mongoose.model('CodingProblem', CodingProblemSchema);
const Submission = mongoose.model('Submission', SubmissionSchema);
module.exports = { CodingProblem, Submission };
