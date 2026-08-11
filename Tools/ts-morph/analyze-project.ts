import { Project } from 'ts-morph';

const project = new Project({
  tsConfigFilePath: 'tsconfig.json'
});

const sourceFiles = project.getSourceFiles('src/**/*.ts');
console.log(`[ts-morph] Analyzed ${sourceFiles.length} NestJS source files in src/`);

sourceFiles.forEach((sf) => {
  const classes = sf.getClasses();
  if (classes.length > 0) {
    classes.forEach((c) => {
      const decorators = c.getDecorators().map(d => d.getName());
      console.log(`  - Class '${c.getName()}' Decorators: [${decorators.join(', ')}] in ${sf.getBaseName()}`);
    });
  }
});
