import process from 'process';
import { Buffer } from 'buffer';

(window as any).process = (window as any).process || process;
(window as any).Buffer = (window as any).Buffer || Buffer;
