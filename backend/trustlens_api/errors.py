class ModelGatewayError(Exception):
    """A safe-to-report model gateway failure."""


class FHIRIntegrationError(Exception):
    """A safe-to-report FHIR integration failure."""
