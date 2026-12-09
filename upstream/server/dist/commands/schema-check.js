var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { asHuman } from '@immich/sql-tools';
import { Command, CommandRunner } from 'nest-commander';
import { ErrorMessages } from "../constants.js";
import { CliService } from "../services/cli.service.js";
let SchemaCheck = class SchemaCheck extends CommandRunner {
    service;
    constructor(service) {
        super();
        this.service = service;
    }
    async run() {
        try {
            const { migrations, drift } = await this.service.schemaReport();
            if (migrations.every((item) => item.status === 'applied')) {
                console.log('Migrations are up to date');
            }
            else {
                console.log('Migration issues detected:');
                for (const migration of migrations) {
                    switch (migration.status) {
                        case 'deleted': {
                            console.log(`  - ${migration.name} was applied, but the file no longer exists on disk`);
                            break;
                        }
                        case 'missing': {
                            console.log(`  - ${migration.name} exists on disk, but has not been applied to the database`);
                            break;
                        }
                        case 'applied': {
                            break;
                        }
                    }
                }
            }
            if (drift.items.length === 0) {
                console.log('\nNo schema drift detected');
            }
            else {
                console.log(`\n${ErrorMessages.SchemaDrift}`);
                for (const item of drift.items) {
                    console.log(`  - ${item.type}: ` + asHuman(item));
                }
                console.log(`

The below SQL is automatically generated and may be helpful for resolving drift. ** Use at your own risk! **

\`\`\`sql
${drift.asSql().join('\n')}
\`\`\`
`);
            }
        }
        catch (error) {
            console.error(error);
            console.error('Unable to debug migrations');
        }
    }
};
SchemaCheck = __decorate([
    Command({
        name: 'schema-check',
        description: 'Verify database migrations and check for schema drift',
    }),
    __metadata("design:paramtypes", [CliService])
], SchemaCheck);
export { SchemaCheck };
//# sourceMappingURL=schema-check.js.map