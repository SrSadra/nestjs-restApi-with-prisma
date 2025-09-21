import { DataSource, DataSourceOptions } from "typeorm";
import { UserEntity } from "./entities/User";
import { Profile } from "./entities/Profile";
import { WordEntity } from "./entities/Word";
import { ExampleEntity } from "./entities/Example";
import { CommentEntity } from "./entities/Comment";
import { RequestedWordEntity } from "./entities/RequestedWord";
import { TranslateEntity } from "./entities/Translate";
import { EventsEntity } from "./entities/Events";

// const configService = new ConfigService(); // if first approach didnt work



export const dataSourceOption: DataSourceOptions = {
    type: 'mysql',
    host: process.env.DB_HOST || 'localhost', 
    port: Number(process.env.DB_PORT) || 3306,
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'rootpassword',
    database: process.env.DB_NAME || 'mydb',
    entities: [UserEntity, Profile, WordEntity, ExampleEntity, CommentEntity, RequestedWordEntity, TranslateEntity, EventsEntity],
    migrations: ["dist/db/migrations/*.js"]
}

const dataSource = new DataSource(dataSourceOption);

export default dataSource;