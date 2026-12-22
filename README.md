# nest-shared-instance-hooks

Minimal reproduction: NestJS calls the lifecycle hooks of one instance twice when a factory in another module returns it.

```
npm ci
npm start
```

Actual output:

```
onModuleInit
onModuleInit
onModuleDestroy
onModuleDestroy
```

Expected output:

```
onModuleInit
onModuleDestroy
```
