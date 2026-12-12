import React from 'react';
import { Linking, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeProvider';
import { useContentInsets } from '../components/FloatingDock';
import { useT } from '../i18n';
import { Group, GROUP_COLORS, PageHeader, Row } from '../components/SettingsUI';
import { log as appLog } from '../data/applog';

const SUPPORT_URL = 'https://github.com/sixseriess/LYNE-ANDRIOD/issues';

export function SupportScreen() {
  const { theme } = useTheme();
  const t = useT();
  const pad = useContentInsets();
  const { text, textSecondary } = theme.colors;

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: pad.top + 8, paddingBottom: pad.bottom + pad.endPadding, paddingHorizontal: 16, width: '100%', maxWidth: 560, alignSelf: 'center' }}
      >
        <PageHeader title={t('settings.support')} />
        <Text style={{ color: text, fontSize: 15, lineHeight: 22, marginTop: 10 }}>{t('support.body')}</Text>
        <Group label="Support & feedback" color={GROUP_COLORS.sky}>
          <Row
            first
            title="Open LYNE support"
            hint="Report bugs or suggest a feature on GitHub"
            onPress={() => {
              appLog('ui', 'support: open LYNE GitHub issues');
              Linking.openURL(SUPPORT_URL).catch(() => {});
            }}
            right={<Ionicons name="open-outline" size={18} color={textSecondary} />}
          />
        </Group>
        <Group label="Project" color={GROUP_COLORS.lilac}>
          <Row
            first
            title="LYNE source code"
            hint="github.com/sixseriess/LYNE-ANDRIOD"
            onPress={() => Linking.openURL('https://github.com/sixseriess/LYNE-ANDRIOD').catch(() => {})}
            right={<Ionicons name="open-outline" size={18} color={textSecondary} />}
          />
        </Group>
      </ScrollView>
    </View>
  );
}
