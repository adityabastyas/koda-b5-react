const CardProduct = ({ name, quantity, price, status }) => {
  return (
    <>
      <tr>
        <td className='border border-gray-300'>{name}</td>
        <td className='border border-gray-300'>{quantity}</td>
        <td className='border border-gray-300'>{price}</td>
        <td className='border border-gray-300'>{status}</td>
      </tr>
    </>
  );
};

export default CardProduct;
