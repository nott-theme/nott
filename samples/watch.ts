// Price Radar: flag an offer that moved past the cap
import { notify, type Offer } from "./radar";

const PRICE_CAP = 0.15;
const GTIN = /^\d{8,14}$/;

export class Watch<T extends Offer> {
  private seen = new Map<string, number>();

  async check(offer: T): Promise<boolean> {
    if (!GTIN.test(offer.gtin)) throw new TypeError(`bad GTIN ${offer.gtin}`);
    const last = this.seen.get(offer.gtin) ?? offer.price;
    const drift = (offer.price - last) / last;
    if (Math.abs(drift) < PRICE_CAP) return false;
    this.seen.set(offer.gtin, offer.price);
    await notify(`${offer.gtin} moved ${drift.toFixed(2)}`);
    return true;
  }
}
