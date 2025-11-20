export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  minimum: 0;
  maximum: 5;
  filterIds: [string];
  image_url: string;
  delivery_time_minutes: number;
}
