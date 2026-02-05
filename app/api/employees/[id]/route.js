import { NextResponse } from "next/server";
import DBConnection from "../../../../dbConnection/dbConnection";
import employeeModel from "../../../../models/usersModel";

export async function GET(req, { params }) {
    try {
        await DBConnection()

        const { id } = await params

        const employee = await employeeModel.findById(id)

        if (!employee) {
            return NextResponse.json({
                success: false,
                message: "Employee not found"
            }, { status: 404 })
        }

        return NextResponse.json(employee, { status: 200 })

    } catch (error) {
        return NextResponse.json({
            success: false,
            message: error.message || "Fetch failed"
        }, { status: 500 })
    }
}

export async function PUT(req, { params }) {
    try {
        await DBConnection()
        const { id } = await params
        const body = await req.json()

        const updatedEmployee = await employeeModel.findByIdAndUpdate(id, body, {
            new: true,
            runvalidators: true
        })

        if (!updatedEmployee) {
            return NextResponse.json({
                success: false,
                message: "Employee not found."
            }, { status: 404 })
        }

        return NextResponse.json({
            success: true,
            message: "Employee updated sccessfully."
        }, { status: 200 })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: error.message || "Update failed"
        }, { status: 500 })
    }
}

export async function DELETE(req, { params }) {
    console.log("params:", params)
    try {
        await DBConnection()

        const { id } = await params
        const deletedEmployee = await employeeModel.findByIdAndDelete(id)

        if (!deletedEmployee) {
            return NextResponse.json({
                success: false,
                message: "Emplyee not found"
            }, { status: 404 })
        }

        return NextResponse.json({
            success: true,
            message: "Employee deleted sccessfully."
        }, { status: 200 })
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: error.message || "Delete failed"
        })
    }
}