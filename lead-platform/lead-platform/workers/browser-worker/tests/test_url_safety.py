import socket

import pytest

from app.url_safety import UrlRejected, is_public_ip, validate_url


def resolver_for(mapping: dict[str, list[str]]):
    async def _resolve(host: str, port: int) -> list[str]:  # noqa: ARG001
        if host not in mapping:
            raise UrlRejected("dns_nxdomain", "yok")
        return mapping[host]

    return _resolve


PUBLIC = resolver_for({"example.com": ["93.184.216.34"], "www.example.com": ["93.184.216.34"]})


@pytest.mark.parametrize(
    "ip",
    [
        "127.0.0.1", "127.1.2.3", "10.0.0.5", "172.16.0.1", "172.31.255.255", "192.168.1.1",
        "169.254.169.254",  # bulut metadata
        "169.254.0.1", "100.64.0.1", "0.0.0.0", "224.0.0.1", "::1", "fe80::1", "fc00::1",
        "::ffff:127.0.0.1", "::ffff:10.0.0.1", "::ffff:169.254.169.254", "64:ff9b::1", "not-an-ip",
    ],
)
def test_non_public_ips_are_rejected(ip):
    assert not is_public_ip(ip)


@pytest.mark.parametrize("ip", ["93.184.216.34", "8.8.8.8", "1.1.1.1", "2606:4700:4700::1111"])
def test_public_ips_are_accepted(ip):
    assert is_public_ip(ip)


@pytest.mark.parametrize(
    "url",
    [
        "file:///etc/passwd", "ftp://example.com/x", "javascript:alert(1)", "data:text/html,<h1>x</h1>",
        "gopher://example.com", "//example.com", "example.com", "",
        "http://user:pass@example.com/", "http://user@example.com/",
        "http://example.com:22/", "http://example.com:6379/", "http://example.com:3306/",
        "http://exa\nmple.com/", "http://example.com/" + "a" * 3000,
    ],
)
async def test_invalid_urls_are_rejected(url):
    with pytest.raises(UrlRejected) as e:
        await validate_url(url, PUBLIC)
    assert e.value.kind == "invalid_url"


@pytest.mark.parametrize(
    "url",
    [
        "http://127.0.0.1/", "http://localhost/", "http://[::1]/", "http://169.254.169.254/latest/meta-data/",
        "http://10.0.0.1:8080/", "http://192.168.0.1/", "https://[::ffff:127.0.0.1]/", "http://0.0.0.0/",
    ],
)
async def test_private_targets_are_blocked_as_ssrf(url):
    resolver = resolver_for({"localhost": ["127.0.0.1", "::1"]})
    with pytest.raises(UrlRejected) as e:
        await validate_url(url, resolver)
    assert e.value.kind == "blocked_ssrf"


async def test_hostname_resolving_to_private_ip_is_blocked():
    resolver = resolver_for({"evil.example": ["10.1.2.3"]})
    with pytest.raises(UrlRejected) as e:
        await validate_url("https://evil.example/", resolver)
    assert e.value.kind == "blocked_ssrf"


async def test_mixed_public_and_private_answers_are_blocked():
    # DNS rebinding benzeri: biri genel biri ozel iki kayit
    resolver = resolver_for({"mixed.example": ["93.184.216.34", "127.0.0.1"]})
    with pytest.raises(UrlRejected) as e:
        await validate_url("https://mixed.example/", resolver)
    assert e.value.kind == "blocked_ssrf"


@pytest.mark.parametrize("url", ["http://2130706433/", "http://0x7f.0.0.1/", "http://017700000001/", "http://127.1/"])
async def test_obfuscated_loopback_forms_are_blocked_by_system_resolution(url):
    """Ondalik/hex/oktal IP gizleme: sistem cozumleyici bunlari loopback'e cevirir ve engellenir."""
    from app.url_safety import system_resolver

    try:
        with pytest.raises(UrlRejected) as e:
            await validate_url(url, system_resolver)
        assert e.value.kind in {"blocked_ssrf", "dns_nxdomain", "dns_error", "invalid_url"}
    except socket.gaierror:  # pragma: no cover
        pytest.skip("platform bu bicimi cozumlemiyor")


async def test_nxdomain_is_reported_as_dns_nxdomain():
    with pytest.raises(UrlRejected) as e:
        await validate_url("https://yok.example/", resolver_for({}))
    assert e.value.kind == "dns_nxdomain"


async def test_valid_public_url_returns_target_with_ips():
    t = await validate_url("https://www.example.com/a/b?x=1", PUBLIC)
    assert (t.scheme, t.host, t.port, t.path_query) == ("https", "www.example.com", 443, "/a/b?x=1")
    assert t.ips == ("93.184.216.34",)


async def test_idn_hosts_are_converted_to_ascii():
    resolver = resolver_for({"xn--gl-xka.example": ["93.184.216.34"]})
    t = await validate_url("https://gül.example/", resolver)
    assert t.host == "xn--gl-xka.example"


async def test_allow_private_flag_permits_loopback_only_when_enabled():
    t = await validate_url("http://127.0.0.1:8080/x", PUBLIC, allow_private=True)
    assert t.ips == ("127.0.0.1",)
    with pytest.raises(UrlRejected):
        await validate_url("http://127.0.0.1:8080/x", PUBLIC, allow_private=False)
