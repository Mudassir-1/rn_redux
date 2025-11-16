
import { View, Text, Button, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux'
import { getuserslist } from './redux/actions'
import { useEffect } from 'react';



function Userslist(props) {

  const dispatch = useDispatch()
  const apiuserlist = useSelector((state) => state.reducer)

  useEffect(() => {
    dispatch(getuserslist())
  }, [dispatch])

  console.log(apiuserlist)




  return (
    <View style={{ backgroundColor: 'red', padding: 10, paddingRight: 15 }}>
      <Text>Users List</Text>
      <ScrollView>
        {
        apiuserlist && apiuserlist.length > 0 ?
          apiuserlist.map((item) => {
            return <Text>{item.id} - {item.name}</Text> 
          }) :
          <Text>Api Not Called</Text>
      }
      </ScrollView>
    </View>
  );
}



export default Userslist;


            // Handle both dummyjson users and jsonplaceholder posts
            // const displayText = item.title 
            //   ? `${item.id} - ${item.title}` 
            //   : `${item.id} - ${item.firstName || ''} ${item.lastName || ''}`.trim() || item.email || 'User';
            // return <Text key={item.id || index}>{displayText}</Text>