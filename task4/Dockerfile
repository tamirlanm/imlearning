ARG DOTNET_VERSION=10.0

FROM node:22 AS frontend-build

WORKDIR /app

COPY Roshambo-client/package*.json ./

RUN npm ci

COPY Roshambo-client/ ./

RUN npm run build


FROM mcr.microsoft.com/dotnet/sdk:${DOTNET_VERSION} AS backend-build

WORKDIR /src

COPY Roshambo.Api/Roshambo.Api.csproj Roshambo.Api/

RUN dotnet restore Roshambo.Api/Roshambo.Api.csproj

COPY Roshambo.Api/ Roshambo.Api/

RUN dotnet publish Roshambo.Api/Roshambo.Api.csproj \
    -c Release --no-restore -o /app/publish

COPY --from=frontend-build /app/dist/ /app/publish/wwwroot/


FROM mcr.microsoft.com/dotnet/aspnet:${DOTNET_VERSION} AS final

WORKDIR /app

COPY --from=backend-build /app/publish .

ENV ASPNETCORE_URLS=http://0.0.0.0:10000

EXPOSE 10000

ENTRYPOINT ["dotnet", "Roshambo.Api.dll"]