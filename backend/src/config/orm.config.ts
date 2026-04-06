import { registerAs } from "@nestjs/config";
import { TypeOrmModuleOptions } from "@nestjs/typeorm";
import { Usuario } from "../usuario/model/usuario.model";
import { Note } from "../note/model/note.model";
import { Noteshare } from "../noteshare/model/noteshare.model";
import { Attachment } from "../attachment/model/attachment.model";

export default registerAs(
    'orm.config',
    (): TypeOrmModuleOptions => ({
        type: 'postgres',
        host: '127.0.0.1',
        port: 5435,
        username: 'sa',
        password: '1844',
        database: 'examen-sergio-db',
        entities: [Usuario, Note, Noteshare, Attachment],
        synchronize: true,
    }),
);