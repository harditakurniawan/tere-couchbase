import { Inject, Injectable } from '@nestjs/common';
import { CONNECTION_TOKEN } from 'apps/utils/dynamic_modules/couchbase/tokens';
import { Cluster } from 'couchbase';

@Injectable()
export class AppService {
  constructor(
    @Inject(CONNECTION_TOKEN('default'))
    private readonly cluster: Cluster,
  ) {}

  async get() {
    const bucket = this.cluster.bucket('testing');
    const collection = bucket.collection('cat');

    const result = await collection.get('da90c2ca-44db-45fa-a0ef-accfd8a1a75e');
    return result.content;
  }
}
