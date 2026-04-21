import {
  IonAlert,
  IonButton,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

import { useState } from 'react';

interface ImcResult {
  id: string;
  imc: number;
  date: string;
}

interface ListagemProps {
  results: ImcResult[];
  onClearResults: () => void;
}

const Listagem: React.FC<ListagemProps> = ({ results, onClearResults }) => {
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Listagem</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <div style={{ padding: '18px' }}>
          <IonButton
            expand="block"
            color="danger"
            onClick={() => setShowConfirm(true)}
            disabled={results.length === 0}
          >
            Apagar
          </IonButton>

          {results.length === 0 ? (
            <p style={{ marginTop: '20px', color: '#666', textAlign: 'center' }}>
              Nenhum resultado de IMC registrado.
            </p>
          ) : (
            <IonList style={{ marginTop: '18px' }}>
              {results.map((item) => (
                <IonItem key={item.id} style={{ borderRadius: '12px', marginBottom: '10px' }}>
                  <IonLabel>
                    <h3>IMC: {item.imc.toFixed(1)}</h3>
                    <p>{item.date}</p>
                  </IonLabel>
                </IonItem>
              ))}
            </IonList>
          )}

          <IonAlert
            isOpen={showConfirm}
            header="Confirmação"
            message="Deseja realmente excluir"
            buttons={[
              {
                text: 'Não',
                role: 'cancel',
                handler: () => setShowConfirm(false),
              },
              {
                text: 'Sim',
                handler: () => {
                  onClearResults();
                  setShowConfirm(false);
                },
              },
            ]}
            onDidDismiss={() => setShowConfirm(false)}
          />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Listagem;
