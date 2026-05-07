import { api } from './api';
import defs from './api';

export type apitype = typeof defs;
export const API = { api } as apitype;
