import { createLogger, format, transports } from "winston";

export const logger = createLogger({
    level: 'debug',
    format: format.combine(
        format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.printf(info => `${info.timestamp} ${info.level.toUpperCase()}: ${info.message}`)
    ),
    transports: [
        new transports.Console({
            format: format.combine(
                format.colorize(),
                format.simple()
            )
        }),
        new transports.File({ 
            filename: "logs/universal.log" 
        }),
        new transports.File({ 
            filename: "logs/error.log", 
            level: "error" 
        })
    ]
});