type AccommodationId = string & { readonly __brand: unique symbol };
const _id = '123' as const satisfies AccommodationId;
