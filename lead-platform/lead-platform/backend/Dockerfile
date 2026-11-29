FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY LeadPlatform.sln ./
COPY src/LeadPlatform.Domain/*.csproj src/LeadPlatform.Domain/
COPY src/LeadPlatform.Application/*.csproj src/LeadPlatform.Application/
COPY src/LeadPlatform.Infrastructure/*.csproj src/LeadPlatform.Infrastructure/
COPY src/LeadPlatform.Api/*.csproj src/LeadPlatform.Api/
COPY tests/LeadPlatform.Tests/*.csproj tests/LeadPlatform.Tests/
RUN dotnet restore
COPY . .
RUN dotnet publish src/LeadPlatform.Api -c Release -o /app --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS run
WORKDIR /app
COPY --from=build /app .
ENV ASPNETCORE_URLS=http://+:8080
USER $APP_UID
EXPOSE 8080
ENTRYPOINT ["dotnet", "LeadPlatform.Api.dll"]
