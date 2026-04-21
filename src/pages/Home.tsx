import './Home.css';

import { IonButton, IonContent, IonHeader, IonIcon, IonInput, IonItem, IonLabel, IonPage, IonTab, IonTabBar, IonTabButton, IonTabs, IonTitle, IonToast, IonToolbar } from '@ionic/react';
import { constructOutline, copyOutline, documentTextOutline, refreshOutline } from 'ionicons/icons';
import { generateCNPJ, validateCNPJ } from '../utils/cnpjUtils';
import { generateCPF, validateCPF } from '../utils/cpfUtils';

import { useState } from 'react';

const maskCPF = (value: string): string => {
  const cleaned = value.replace(/\D/g, '').slice(0, 11);
  const match = cleaned.match(/^(\d{0,3})(\d{0,3})(\d{0,3})(\d{0,2})$/);
  if (!match) return cleaned;
  return `${match[1]}${match[2] ? '.' + match[2] : ''}${match[3] ? '.' + match[3] : ''}${match[4] ? '-' + match[4] : ''}`;
};

const maskCNPJ = (value: string): string => {
  const cleaned = value.replace(/\D/g, '').slice(0, 14);
  const match = cleaned.match(/^(\d{0,2})(\d{0,3})(\d{0,3})(\d{0,4})(\d{0,2})$/);
  if (!match) return cleaned;
  return `${match[1]}${match[2] ? '.' + match[2] : ''}${match[3] ? '.' + match[3] : ''}${match[4] ? '/' + match[4] : ''}${match[5] ? '-' + match[5] : ''}`;
};

const Home: React.FC = () => {
  const [cpfInput, setCpfInput] = useState('');
  const [cnpjInput, setCnpjInput] = useState('');
  const [generatedCpf, setGeneratedCpf] = useState('');
  const [generatedCnpj, setGeneratedCnpj] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [toastColor, setToastColor] = useState<'success' | 'danger'>('success');
  const [showToast, setShowToast] = useState(false);

  const handleValidateCPF = () => {
    const isValid = validateCPF(cpfInput);
    setToastMessage(isValid ? '✅ CPF válido!' : '❌ CPF inválido!');
    setToastColor(isValid ? 'success' : 'danger');
    setShowToast(true);
  };

  const handleValidateCNPJ = () => {
    const isValid = validateCNPJ(cnpjInput);
    setToastMessage(isValid ? '✅ CNPJ válido!' : '❌ CNPJ inválido!');
    setToastColor(isValid ? 'success' : 'danger');
    setShowToast(true);
  };

  const handleGenerate = () => {
    setGeneratedCpf(maskCPF(generateCPF()));
    setGeneratedCnpj(maskCNPJ(generateCNPJ()));
  };

  const handleClear = () => {
    setCpfInput('');
    setCnpjInput('');
  };

  const handleCopy = (text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text).catch(() => {});
  };

  return (
    <IonPage>
      <IonContent fullscreen>
        <IonTabs>
          <IonTabBar slot="bottom">
            <IonTabButton tab="validator">
              <IonIcon icon={documentTextOutline} />
              <IonLabel>Validador</IonLabel>
            </IonTabButton>
            <IonTabButton tab="generator">
              <IonIcon icon={constructOutline} />
              <IonLabel>Gerador</IonLabel>
            </IonTabButton>
          </IonTabBar>
          <IonTab tab="validator">
            <IonPage>
              <IonHeader>
                <IonToolbar>
                  <IonTitle>Validador CPF/CNPJ</IonTitle>
                </IonToolbar>
              </IonHeader>
              <IonContent>
                <div className="homePageContainer">
                  <div className="homeCard">
                    <IonItem>
                      <IonLabel position="stacked">CPF</IonLabel>
                      <IonInput value={cpfInput} onIonChange={e => setCpfInput(maskCPF(e.detail.value!))} placeholder="000.000.000-00" />
                    </IonItem>
                    <IonButton expand="block" onClick={handleValidateCPF}>Validador</IonButton>
                    <IonItem>
                      <IonLabel position="stacked">CNPJ</IonLabel>
                      <IonInput value={cnpjInput} onIonChange={e => setCnpjInput(maskCNPJ(e.detail.value!))} placeholder="00.000.000/0000-00" />
                    </IonItem>
                    <IonButton expand="block" onClick={handleValidateCNPJ}>Validador</IonButton>
                    <IonButton expand="block" color="warning" fill="solid" onClick={handleClear}>
                      <IonIcon icon={refreshOutline} slot="start" />
                      Limpar
                    </IonButton>
                  </div>
                </div>
              </IonContent>
            </IonPage>
          </IonTab>
          <IonTab tab="generator">
            <IonPage>
              <IonHeader>
                <IonToolbar>
                  <IonTitle>Gerador CPF/CNPJ</IonTitle>
                </IonToolbar>
              </IonHeader>
              <IonContent>
                <div className="homePageContainer">
                  <div className="homeCard">
                    <IonItem>
                      <IonLabel position="stacked">CPF</IonLabel>
                      <IonInput value={generatedCpf} readonly />
                      <IonButton slot="end" fill="clear" onClick={() => handleCopy(generatedCpf)}>
                        <IonIcon icon={copyOutline} />
                      </IonButton>
                    </IonItem>
                    <IonItem>
                      <IonLabel position="stacked">CNPJ</IonLabel>
                      <IonInput value={generatedCnpj} readonly />
                      <IonButton slot="end" fill="clear" onClick={() => handleCopy(generatedCnpj)}>
                        <IonIcon icon={copyOutline} />
                      </IonButton>
                    </IonItem>
                    <IonButton expand="block" color="success" onClick={handleGenerate}>Gerar</IonButton>
                  </div>
                </div>
              </IonContent>
            </IonPage>
          </IonTab>
        </IonTabs>
        <IonToast isOpen={showToast} onDidDismiss={() => setShowToast(false)} message={toastMessage} duration={2000} color={toastColor} cssClass={toastColor === 'danger' ? 'custom-toast-error' : ''} />
      </IonContent>
    </IonPage>
  );
};

export default Home;
