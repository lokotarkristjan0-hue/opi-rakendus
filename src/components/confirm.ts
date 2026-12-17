// Küsib kinnitust enne kustutamist. Veebis brauseri aken, telefonis Alert.
import { Alert, Platform } from "react-native";

import { t } from "@/i18n";

export function confirmDelete(onConfirm: () => void) {
  if (Platform.OS === "web") {
    if (window.confirm(t.common.confirmDelete)) onConfirm();
    return;
  }
  Alert.alert(t.common.delete, t.common.confirmDelete, [
    { text: t.common.cancel, style: "cancel" },
    { text: t.common.delete, style: "destructive", onPress: onConfirm },
  ]);
}
