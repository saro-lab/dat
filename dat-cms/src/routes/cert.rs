use crate::api::{Api, ApiResult};
use crate::dto::cert::{CertificateList, ListCertificatesQuery, RegisterCertificateCommand};
use crate::env::ENV;
use crate::extract::{ApiPath, ApiQuery};
use crate::request_context::RequestContext;
use crate::state::AppState;
use axum::extract::State;
use axum::routing::{get, post};
use axum::{Extension, Router};
use serde::Deserialize;

pub static API_VERSION: &str = "v1";
const FULL: bool = false;
const VERIFY_ONLY: bool = true;

#[derive(Deserialize)]
pub struct GetCertificateQuery {
    pub version: Option<i64>,
}

pub fn router() -> Router<AppState> {
    Router::new()
        .route(format!("/{API_VERSION}/cert/{{signature_algorithm}}/{{crypto_algorithm}}/{{certificate_propagation_delay_seconds}}/{{dat_issuance_duration_seconds}}/{{dat_ttl_seconds}}").as_str(), post(generate_certificate))
        .route(format!("/{API_VERSION}/certs").as_str(), get(get_certificate_list::<FULL>))
        .route(format!("/{API_VERSION}/certs.json").as_str(), get(get_certificate_list_json::<FULL>))
        .route(format!("/{API_VERSION}/certs/verify-only").as_str(), get(get_certificate_list::<VERIFY_ONLY>))
        .route(format!("/{API_VERSION}/certs/verify-only.json").as_str(), get(get_certificate_list_json::<VERIFY_ONLY>))
        .route("/health", get(health))
        .route("/ip", get(ip))
        .route("/version", get(version))
        .route("/version/api", get(version_api))
}

async fn health() -> &'static str {
    "OK"
}
async fn ip(Extension(ctx): Extension<RequestContext>) -> String {
    ctx.ip().to_string()
}
async fn version_api() -> &'static str {
    API_VERSION
}

async fn version(Extension(ctx): Extension<RequestContext>) -> ApiResult<&'static str> {
    ctx.is_master()?;
    Ok(&ENV.server.version)
}

pub async fn generate_certificate(
    ApiPath((
        signature_algorithm,
        crypto_algorithm,
        certificate_propagation_delay_seconds,
        dat_issuance_duration_seconds,
        dat_ttl_seconds,
    )): ApiPath<(String, String, i64, i64, i64)>,
    State(state): State<AppState>,
    Extension(ctx): Extension<RequestContext>,
) -> ApiResult<String> {
    ctx.is_master()?;
    let cmd = RegisterCertificateCommand {
        signature_algorithm,
        crypto_algorithm,
        certificate_propagation_delay_seconds,
        dat_issuance_duration_seconds,
        dat_ttl_seconds,
    };
    cmd.validate_algorithms()?;
    if let Err(reason) = cmd.validate() {
        return Err(Api::bad_request()
            .details(serde_json::Value::from(reason))
            .into());
    }
    let (new_cid, delete_count) = state.certificates.register(cmd, &state.db).await?;
    tracing::info!(
        "{} GENERATE CERTIFICATE [{new_cid}] / DELETE {delete_count} CERTIFICATES",
        ctx.ip()
    );
    Ok("OK".to_string())
}

async fn get_certificate_list<const VERIFY: bool>(
    ApiQuery(params): ApiQuery<GetCertificateQuery>,
    Extension(ctx): Extension<RequestContext>,
    State(state): State<AppState>,
) -> ApiResult<String> {
    let certs = list_certificates(&state, &ctx, params.version, VERIFY).await?;
    Ok(certs.export(params.version.is_some()))
}

async fn get_certificate_list_json<const VERIFY: bool>(
    ApiQuery(params): ApiQuery<GetCertificateQuery>,
    Extension(ctx): Extension<RequestContext>,
    State(state): State<AppState>,
) -> ApiResult<Api<CertificateList>> {
    let certs = list_certificates(&state, &ctx, params.version, VERIFY).await?;
    Ok(Api::ok(certs))
}

async fn list_certificates(
    state: &AppState,
    ctx: &RequestContext,
    version: Option<i64>,
    verify_only: bool,
) -> ApiResult<CertificateList> {
    if verify_only {
        ctx.is_cert_verify()?;
    } else {
        ctx.is_cert_full()?;
    }
    let query = ListCertificatesQuery {
        version: version.unwrap_or(0),
        verify_only,
    };
    let certs = state.certificates.list(query, &state.db).await?;
    let kind = if verify_only {
        "VERIFY CERTIFICATES"
    } else {
        "CERTIFICATES"
    };
    tracing::info!("{} GET {} {}", ctx.ip(), certs.size(), kind);
    Ok(certs)
}
