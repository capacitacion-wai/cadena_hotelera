from datetime import datetime
from zoneinfo import ZoneInfo

from playwright.sync_api import expect


def test_lista_huespedes_alojados_de_toda_la_cadena(cliente, pagina, paso):
    response = cliente.get("/api/huespedes?limit=100&offset=0")
    assert response.status_code == 200, response.text
    page = response.json()
    hoy = datetime.now(ZoneInfo("Europe/Madrid")).date().isoformat()
    assert page["total"] > 0
    assert all(row["entrada"] <= hoy < row["salida"] for row in page["items"])
    assert any(
        row["huesped"] == "Amparo Vidal" and row["hotel"] == "Gran Hotel Centro"
        for row in page["items"]
    )

    pagina.goto("/huespedes")
    expect(pagina.get_by_role("heading", name="Huéspedes alojados")).to_be_visible()
    expect(pagina.get_by_role("columnheader", name="Huésped")).to_be_visible()
    expect(pagina.get_by_role("columnheader", name="Hotel")).to_be_visible()
    expect(pagina.get_by_role("columnheader", name="Habitación")).to_be_visible()
    fila_amparo = pagina.get_by_role("row").filter(has_text="Amparo Vidal")
    expect(fila_amparo).to_contain_text("Gran Hotel Centro")
    expect(fila_amparo).to_contain_text("Pendiente de asignación")
    paso("La lista global muestra los huéspedes alojados y sus datos de estancia")
