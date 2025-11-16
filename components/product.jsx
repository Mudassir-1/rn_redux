import { View, Text, Button, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux'
import { addtocart, removetocart } from './redux/actions'
import { useEffect, useState } from 'react';




function Product(props) {

  const item = props.item
  const dispatch = useDispatch()
  const [isAdded, setisAdded] = useState(false)


  const Handleaddtocart = (item) => {
    dispatch(addtocart(item))
  }

  const Handleremovetocart = (item) => {
    dispatch(removetocart(item.name))
    // console.log(item)
  }

  const cartitems = useSelector((state) => state.cart)

  useEffect(() => {
    // Safety check: ensure cartitems is an array
    if (Array.isArray(cartitems)) {
      let result = cartitems.filter((element)=>{
        return element.name == item.name
      })
      if(result.length){
        setisAdded(true)
      }else{
        setisAdded(false)
      }
    } else {
      setisAdded(false)
    }

  }, [cartitems, item])


  return (
    <View style={{ flexDirection: 'row', gap: 20, padding: 10, justifyContent: 'space-between', marginBottom: 20, alignItems: 'center' }}>
      <Text>{item.name}</Text>
      <Text>{item.price}</Text>
      <Text>{item.remaining}</Text>
      {
        isAdded ?
          <Button title="Remove To Cart" onPress={() => Handleremovetocart(item)} />
          :
          <Button title="Add To Cart" onPress={() => Handleaddtocart(item)} />
      }
    </View>
  );
}



export default Product;
