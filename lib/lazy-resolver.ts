import type { FieldValues, Resolver } from 'react-hook-form';
import type { ZodType } from 'zod';

/**
 * A react-hook-form resolver that validates with the shared zod schema, but loads zod and the schema
 * on first use instead of in the page's first-load JS. Call `warm()` when the user first focuses the form.
 */
export function lazyZodResolver<TIn extends FieldValues, TOut>(
  loadSchema: () => Promise<ZodType>,
): { resolver: Resolver<TIn, unknown, TOut>; warm: () => void } {
  let pending: Promise<Resolver<TIn, unknown, TOut>> | null = null;

  const load = () => {
    pending ??= Promise.all([import('@hookform/resolvers/zod'), loadSchema()]).then(
      ([{ zodResolver }, schema]) =>
        // The schema is typed by the caller; the cast bridges the dynamic import.
        zodResolver(schema as never) as unknown as Resolver<TIn, unknown, TOut>,
    );
    return pending;
  };

  const resolver: Resolver<TIn, unknown, TOut> = async (values, context, options) =>
    (await load())(values, context, options);

  return {
    resolver,
    warm: () => {
      void load();
    },
  };
}
