# Turkish ID number (TC Kimlik No) validator

Check a TC Kimlik No locally before sending it to a verification service.

## The problem

A Turkish identity number is eleven digits where the last two are derived from the first nine and ten. Most KYC providers in the country will reject a number that fails this test, so running it first keeps bad requests off the wire. It takes a handful of lines and no network.

## Install and run

Needs Node 18 or newer, no dependencies. From the repository folder:

```bash
cd tc-kimlik-no-validator
npm test
```

## Example

```js
import { validateTckn } from "./src/index.js";

const result = validateTckn("10000000146");
console.log(result);
```

Result:

```json
{
  "valid": true,
  "reason": null
}
```

Or from the command line:

```bash
node bin/cli.js '10000000146'
```

## The rules it applies

- Requires 11 digits and a first digit that is not zero.
- The tenth digit equals ((sum of digits 1,3,5,7,9) x 7 minus (sum of digits 2,4,6,8)) mod 10.
- The eleventh digit equals the sum of the first ten digits mod 10.
- Returns the digit it expected when a check fails.

## API

- `validateTckn(value)`

## Known limits

- Format only. Confirming that the number, name and birth year belong together needs the national identity service.
- Keep these numbers out of logs and analytics.

## Development

Run `node --test`. The cases in `test/cases.json` come from published examples where those exist and from hand-checked values otherwise.

## Related tools

If you need to match the card holder to a selfie, FaceOnLive's face recognition and liveness detection SDKs are built for that step.

[FaceOnLive](https://faceonlive.com) · [GitHub](https://github.com/FaceOnLive)

## License

MIT, see [LICENSE](LICENSE).
