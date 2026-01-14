import { Pressable, Text, View } from 'react-native'
import { useAuth } from '../../src/contexts/AuthContext'

export default function ProviderDashboard() {
	const {signOut} = useAuth()

	return (
		<View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 12}}>
			<Text style={{  fontSize: 24, fontWeight: '700'}}>
				Dashboard do Colaborador
			</Text>
			<Text>Aqui entram os pedidos e a disponibilidade.</Text>
			<Pressable 
			onPress={signOut}
			style={{ padding: 14, borderRadius: 10, borderWidth: 1}}
			>
				<Text style={{ textAlign: 'center' }}>Sair</Text>
			</Pressable>
		</View>
	)
}