/* eslint-disable prettier/prettier */
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";


export type LogDocument = Log & Document;
export type ErrDocument = Err & Document;


@Schema()
export class Log {
    @Prop()
    massage : string;

    @Prop()
    ip: string;

    @Prop()
    method : string;

    @Prop()
    type : string;
}


@Schema()
export class Err {
    @Prop()
    massage : string;

    @Prop()
    errMassage : string;

    @Prop()
    ip: string;

    @Prop()
    method : string;

    @Prop()
    type : string;
}


export const LogSchema = SchemaFactory.createForClass(Log);
export const ErrSchema = SchemaFactory.createForClass(Err);