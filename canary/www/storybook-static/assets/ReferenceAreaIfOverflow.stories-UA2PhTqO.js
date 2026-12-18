import{R as e}from"./iframe-BnJJ8Iji.js";import{R as s}from"./zIndexSlice-CENcgDr2.js";import{C as p}from"./ComposedChart-FBEFrkYZ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-XGBEa7cC.js";import{X as d}from"./XAxis-BO7vRLI-.js";import{Y as l}from"./YAxis-D6zqgNs5.js";import{R as h}from"./ReferenceArea-DciMUC8R.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CmQedjP_.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm--ASu6Mig.js";import"./index-0wNA3Fk1.js";import"./index-hGn6SgWX.js";import"./RechartsWrapper-BCgihKoP.js";import"./axisSelectors-TfA_qF9l.js";import"./polarAxisSelectors-u7xaUeWH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-MDHKQOys.js";import"./index-Dyb-_-3c.js";import"./renderedTicksSlice-qft88Z-T.js";import"./index-Cvo1sQvN.js";import"./fillDefinitions-XUPI8Ap7.js";import"./CartesianChart-BwGDQ9UD.js";import"./chartDataContext--KVldys1.js";import"./CategoricalChart-BN4vmX-M.js";import"./CartesianAxis-CEIF4qc5.js";import"./tags-1ets24TJ.js";import"./Layer-DZl0RKEY.js";import"./Text-VUzLy_Dq.js";import"./ZIndexLayer-BInWz2hr.js";import"./Label-Cuj5g3A7.js";import"./types-agFF42PZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-caZ1CS9z.js";import"./useAnimationId-D40lqvN6.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <ReferenceArea x1="Page B" x2="Page E" y1={1890} y2={-1000} stroke="red" strokeOpacity={0.3} ifOverflow="extendDomain" />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1900')).toBeInTheDocument();
    expect(await findByText('-950')).toBeInTheDocument();
  }
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
