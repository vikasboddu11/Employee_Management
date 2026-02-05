import mongoose from 'mongoose'

const employeeSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true,
    },

    lastName: {
        type: String,
        required: true,
        trim: true,
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },

    salary: {
        type: Number,
        required: true,
    },

    birthday: {
        type: Date,
        required: true,
    },

    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'active',
    },
}, {
    timestamps: true,
})

const employeeModel = mongoose.models.Employee ||
    mongoose.model('Employee', employeeSchema)
export default employeeModel