import { Injectable } from '@angular/core';
import { RemoteConfig, fetchAndActivate, getBoolean } from '@angular/fire/remote-config';

@Injectable({
  providedIn: 'root'
})
export class RemoteConfigService {

  constructor(private remoteConfig: RemoteConfig) {}

  async loadConfig() {
     this.remoteConfig.settings = {
    minimumFetchIntervalMillis: 0, 
    fetchTimeoutMillis: 60000
  };
    await fetchAndActivate(this.remoteConfig);
  }

  getShowCategories(): boolean {
    return getBoolean(this.remoteConfig, 'show_categories');
  }
}