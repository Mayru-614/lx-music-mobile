import { memo } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { NAV_MENUS } from '@/config/constant'
import { Icon } from '@/components/common/Icon'
import Text from '@/components/common/Text'
import { useTheme } from '@/store/theme/hook'
import { useNavActiveId } from '@/store/common/hook'
import { useI18n } from '@/lang'
import { setNavActiveId } from '@/core/common'
import { createStyle } from '@/utils/tools'

export default memo(() => {
  const theme = useTheme()
  const activeId = useNavActiveId()
  const t = useI18n()

  return (
    <View style={{ ...styles.container, backgroundColor: theme['c-content-background'] }}>
      {NAV_MENUS.map(item => {
        const active = activeId == item.id
        const color = active ? theme['c-primary-font-active'] : theme['c-font-label']
        return (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.72}
            style={styles.item}
            onPress={() => setNavActiveId(item.id)}
          >
            <View style={{
              ...styles.iconWrap,
              backgroundColor: active ? theme['c-primary-light-700-alpha-500'] : 'transparent',
            }}>
              <Icon name={item.icon} size={20} color={color} />
            </View>
            <Text numberOfLines={1} size={10} color={color} style={styles.label}>{t(item.id)}</Text>
          </TouchableOpacity>
        )
      })}
    </View>
  )
})

const styles = createStyle({
  container: {
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 5,
    paddingTop: 5,
    paddingBottom: 4,
    borderTopWidth: 1,
    borderTopColor: 'rgba(128, 128, 128, 0.14)',
  },
  item: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: 46,
    height: 31,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  label: {
    textAlign: 'center',
  },
})
