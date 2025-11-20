import { MidwayConfig } from '@midwayjs/core';

export default {
  // use for cookie sign key, should change to your own and keep security
  keys: '1763623229150_6892',
  koa: {
    port: 7001,
  },
  typeorm: {
    dataSource: {
      default: {
        type: 'mysql',
        host: 'localhost',
        port: 3306,
        username: 'root',
        password: '', // Please set your password
        database: 'visualization_db',
        synchronize: true, // Auto create tables, disable in production
        logging: false,
        entities: ['**/entity/*.ts'],
      }
    }
  },
} as MidwayConfig;
