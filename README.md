# LibrosApp

Angular frontend for the Libros ASP.NET Core API. The PrimeNG table lists books, and the separate form creates a book and refreshes the list.

## Run locally

Start the API with its HTTP profile:

```powershell
dotnet run --project "C:\Users\yerem\interview\Libros\WebApi\WebApi.csproj" --launch-profile http
```

Run the frontend from the LibrosApp directory:

```powershell
npm install
npm start
```

Open http://localhost:4200. The Angular development server proxies `/api/**` to `http://localhost:5086`. For deployment, route `/api/**` on the frontend origin to the API.

`LibrosService` uses Angular `HttpClient` for `GET /api/libros` and `POST /api/libros`.

## Local PrimeUI license

Create `src/app/primeui-license.local.ts` and export your key as `primeUiLicense`. Git ignores this file. Angular uses it when present and falls back to an undefined license in a fresh checkout.
