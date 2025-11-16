import { useEffect, useState } from 'react';
import { View, Text,Button } from 'react-native';
import {useSelector} from 'react-redux'



function Header(props) {

  var navigation = props.navigation
  const [item,setitem] = useState(0) 
  const cartitem = useSelector((data)=>data.cart)
  // console.log(cartitem)
  useEffect(()=>{
    setitem(cartitem.length)
  },[cartitem])

  return (
    <View style={{backgroundColor: 'red', padding: 10,paddingRight:15, flexDirection:'row',alignItems:'center',justifyContent:'space-between' }}>
      <Button title='Users List' onPress={()=>navigation.navigate("users")}></Button>
      <Text style={{fontSize:20}}>Total Products {props.length}</Text>
      <Text style={{ fontSize: 30, textAlign: 'right' }}>{item}</Text>
    </View>
  );
}



export default Header;
