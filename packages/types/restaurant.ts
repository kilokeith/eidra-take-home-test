export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  minimum: 0;
  maximum: 5;
  filter_ids: [string];
  image_url: string;
  delivery_time_minutes: number;
  price_range_id: string;
  price_range?: string;
}
