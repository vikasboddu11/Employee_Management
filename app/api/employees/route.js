import DBConnection from "../../../dbConnection/dbConnection";
import employeeModel from "../../../models/usersModel";
import { NextResponse } from "next/server"


export async function POST(req) {
    try {
        await DBConnection()
        const body = await req.json()
        console.log("from body", body)
        const existingEmployee = await employeeModel.findOne({ email: body.email })

        if (existingEmployee) {
            return NextResponse.json({
                success: false,
                message: "Employer with this Email is already regesterd. Plese check the data carefully."
            })
        }
        const employee = await employeeModel.create(body)
        return NextResponse.json({
            success: true,
            message: "Employee added successfully",
            data: employee
        }, { status: 201 })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: error || "Server error. Please try again."
        })
    }
}

export async function GET() {
    try {
        await DBConnection()
        const employees = await employeeModel.find().sort({ createdAt: -1 })
        return NextResponse.json(employees)
    } catch (error) {
        return NextResponse.json({
            message: error.message
        }, { status: 500 })
    }
}