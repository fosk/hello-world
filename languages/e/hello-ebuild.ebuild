EAPI=8

DESCRIPTION="Prints a greeting"
HOMEPAGE="https://example.com/"
LICENSE="MIT"
SLOT="0"
KEYWORDS="~amd64"

pkg_postinst() {
	elog "Hello, world!"
}
