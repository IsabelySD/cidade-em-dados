
from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.request import urlopen, Request

API_OFICIAL = "https://cf.pe.gov.br/api/observatorio/serie"

ORIGENS_PERMITIDAS = [
    "http://127.0.0.1:5500",
    "http://localhost:5500",
    "https://arabia-maps-zinc-italic.trycloudflare.com"
]

class ProxyHandler(BaseHTTPRequestHandler):

    def do_GET(self):
        if not self.path.startswith("/api/observatorio/serie?"):
            self.send_error(404)
            return

        origem = self.headers.get("Origin", "")

        if origem not in ORIGENS_PERMITIDAS:
            self.send_error(403, "Origem não permitida")
            return

        consulta = self.path.split("?", 1)[1]
        endereco = f"{API_OFICIAL}?{consulta}"

        try:
            requisicao = Request(
                endereco,
                headers={"User-Agent": "CidadeEmDados/1.0"}
            )

            with urlopen(requisicao, timeout=20) as resposta:
                conteudo = resposta.read()

            self.send_response(200)
            self.send_header(
                "Content-Type",
                "application/json; charset=utf-8"
            )
            self.send_header(
                "Access-Control-Allow-Origin",
                origem
            )
            self.end_headers()
            self.wfile.write(conteudo)

        except Exception as erro:
            print("Erro na consulta:", erro)
            self.send_error(502, "Erro ao consultar a API oficial")


servidor = HTTPServer(("127.0.0.1", 8001), ProxyHandler)

print("Servidor intermediário iniciado em http://127.0.0.1:8001")

servidor.serve_forever()
